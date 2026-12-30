import { test, expect } from "@playwright/test";
import { createClient } from "@supabase/supabase-js";
import { initial, snapshot } from "../lib/state";

const email = process.env.TEST_PRESENTER_EMAIL;
const password = process.env.TEST_PRESENTER_PASSWORD;
const otherEmail = process.env.TEST_OTHER_EMAIL;
const otherPassword = process.env.TEST_OTHER_PASSWORD;
test.skip(
  !email || !password || !otherEmail || !otherPassword,
  "Two test presenter accounts required",
);

test("owner controls an independent viewer and stale or unauthorized writes fail", async ({
  page,
  browser,
  request,
  baseURL,
}) => {
  test.setTimeout(120000);
  await page.goto("/presenter");
  await page.getByLabel("Email").fill(email!);
  await page.getByLabel("Password").fill(password!);
  await page.getByRole("button", { name: "Sign in" }).click();
  const creation = page.waitForResponse(
    (r) => r.url().endsWith("/api/sessions") && r.request().method() === "POST",
  );
  await page.getByRole("button", { name: "Create session" }).click();
  const response = await creation;
  expect(response.status()).toBe(201);
  const { id } = await response.json();
  const path = "/api/live/" + id;
  const context = await browser.newContext({
    baseURL,
  });
  const audience = await context.newPage();
  try {
    await audience.goto("/live/" + id);
    await expect(
      audience.getByRole("status").filter({ hasText: "Live" }),
    ).toBeVisible();
    await expect(
      audience.getByRole("button", { name: "Next chapter" }),
    ).toHaveCount(0);
    await page.getByRole("button", { name: "Begin experience" }).click();
    await page.getByRole("button", { name: "Generate ideas" }).click();
    await expect(audience.getByText("Brand A", { exact: true })).toBeVisible({
      timeout: 3500,
    });
    async function jump(n: string) {
      await page.getByRole("button", { name: "Chapter index" }).click();
      await page
        .locator(".indexlist button")
        .filter({ hasText: n })
        .first()
        .click();
    }
    await jump("Content DNA");
    await page.getByRole("button", { name: "Transfer one reel" }).click();
    await expect(audience.locator(".ribbon span").first()).toHaveText("4", {
      timeout: 3500,
    });
    await jump("Enter the Content Lab");
    await page.getByRole("button", { name: "GEO", exact: true }).click();
    await page.locator(".concepts button").first().click();
    await expect(audience.locator(".concepts article")).toHaveCount(3, {
      timeout: 3500,
    });
    await expect(audience.locator(".concepts i")).toBeVisible();
    await context.setOffline(true);
    await jump("From ideas to consistency");
    await page.getByRole("button", { name: "3", exact: true }).click();
    await expect(
      audience.getByText("Reconnecting", { exact: true }),
    ).toBeVisible();
    await context.setOffline(false);
    await expect(audience.locator(".cadence strong")).toHaveText("12", {
      timeout: 3500,
    });
    await audience.reload();
    await expect(audience.locator(".cadence strong")).toHaveText("12");
    const current = snapshot.parse(await (await request.get(path)).json());
    const clientFiles = await audience.evaluate(() =>
      performance
        .getEntriesByType("resource")
        .map((entry) => entry.name)
        .filter((url) => url.includes("/_next/") && url.includes(".js")),
    );
    const publicResponses = await Promise.all(
      [...clientFiles, "/live/" + id, path].map(async (url) =>
        (await request.get(url)).text(),
      ),
    );
    expect(
      publicResponses.some((text) =>
        text.includes("Innaiku unga Instagram page-ku"),
      ),
    ).toBe(false);
    if (process.env.SUPABASE_SERVICE_ROLE_KEY) {
      expect(
        publicResponses.some((text) =>
          text.includes(process.env.SUPABASE_SERVICE_ROLE_KEY!),
        ),
      ).toBe(false);
    }
    const change = { id, expectedRevision: current.revision, state: initial };
    expect(
      (await request.patch("/api/sessions", { data: change })).status(),
    ).toBe(401);
    async function signIn(email: string, password: string) {
      const db = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        { auth: { persistSession: false, autoRefreshToken: false } },
      );
      const { data, error } = await db.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;
      return {
        db,
        headers: { Authorization: "Bearer " + data.session!.access_token },
      };
    }
    const owner = await signIn(email!, password!),
      other = await signIn(otherEmail!, otherPassword!);
    expect(
      (
        await request.patch("/api/sessions", {
          headers: other.headers,
          data: change,
        })
      ).status(),
    ).toBe(409);
    const invisible = await other.db
      .from("presentation_sessions")
      .select("id")
      .eq("id", id);
    expect(invisible.data).toEqual([]);
    expect(
      (
        await request.patch("/api/sessions", {
          headers: owner.headers,
          data: { ...change, expectedRevision: 0 },
        })
      ).status(),
    ).toBe(409);
    expect(
      (
        await request.patch("/api/sessions", {
          headers: owner.headers,
          data: { ...change, state: { ...initial, notes: "private" } },
        })
      ).status(),
    ).toBe(400);
    const huge = await request.patch("/api/sessions", {
      headers: owner.headers,
      data: { ...change, extra: "x".repeat(17000) },
    });
    expect(huge.status()).toBe(413);
    const anonymous = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    );
    expect(
      (await anonymous.from("presentation_sessions").select("id")).error,
    ).toBeTruthy();
    const invalid = await owner.db.rpc("save_search_session", {
      p_id: id,
      p_revision: current.revision,
      p_state: { ...initial, chapter: 13 },
    });
    expect(invalid.error).toBeTruthy();
    expect(await (await request.get(path)).json()).toEqual(current);
    const simultaneous = await Promise.all(
      [1, 2].map(() =>
        request.patch("/api/sessions", {
          headers: owner.headers,
          data: change,
        }),
      ),
    );
    expect(simultaneous.map((r) => r.status()).sort()).toEqual([200, 409]);
  } finally {
    await context.close();
  }
});
