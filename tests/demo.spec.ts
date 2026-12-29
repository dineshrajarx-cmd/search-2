import { test, expect } from "@playwright/test";
for (const width of [360, 768, 1440]) {
  test(`story navigation and layout at ${width}px`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await page.setViewportSize({ width, height: 850 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    expect(await page.locator("main").evaluate(el=>el.scrollWidth <= el.clientWidth)).toBe(true);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "content.",
    );
    await page.getByRole("button", { name: /Begin experience/ }).click();
    for (let n = 1; n <= 12; n++) {
      await expect(page.locator(".chaptertag")).toContainText(
        "Chapter " + String(n).padStart(2, "0"),
      );
      expect(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth <= innerWidth &&
            document.querySelector("main")!.scrollWidth <= innerWidth,
        ),
      ).toBeTruthy();
      if (n === 1) {
        await page.getByText("Generate ideas", { exact: true }).click();
        await page.getByText("Try another brand").click();
        await expect(
          page.getByText("Same topics. Different brands."),
        ).toBeVisible();
      }
      if (n === 6) {
        await page.getByText("Transfer one reel").click();
        await expect(page.locator(".ribbon span").first()).toHaveText("4");
      }
      if (n === 8) {
        await page.getByRole("button", { name: "GEO", exact: true }).click();
        await expect(page.locator(".concepts article")).toHaveCount(3);
        await page.locator(".concepts button").first().click();
        await expect(page.locator(".concepts i")).toBeVisible();
        await page.getByRole("button", { name: "Next reel step" }).click();
        await expect(page.locator(".phone h2")).toHaveText("Context");
      }
      if (n === 9) {
        await page.getByRole("button", { name: "3", exact: true }).click();
        await expect(page.locator(".cadence strong")).toHaveText("12");
        await page.getByText("Reveal example week").click();
        await expect(page.locator(".week p")).toHaveCount(3);
      }
      if (n < 12)
        await page
          .getByRole("button", { name: "Next chapter", exact: true })
          .click();
    }
    await page.getByText("Reveal the final line").click();
    await expect(page.locator(".final")).toBeVisible();
    expect(errors).toEqual([]);
  });
}
test("keyboard, notes, reset, map and missing setup", async ({ page }) => {
  await page.goto("/demo");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(".chaptertag")).toContainText("01");
  await page.getByRole("button", { name: "Experience controls" }).click();
  await page.getByText("Speaker notes").click();
  await expect(page.locator("dialog p")).toContainText("Usually");
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog")).not.toBeVisible();
  await page.getByRole("button", { name: /Chapter index/ }).click();
  await page.getByRole("button", { name: /03 We started/ }).click();
  await page.getByText("Learners", { exact: true }).click();
  await page.getByRole("button", { name: "Experience controls" }).click();
  await page.getByText("Reset current chapter").click();
  await expect(
    page.getByText("Business owners", { exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.goto("/presenter");
  await expect(page.getByRole("heading")).toContainText("Presenter setup");
  await page.goto("/live/bad");
  await expect(page.getByRole("heading")).toHaveText("Invalid audience link");
  expect((await page.request.get("/api/live/bad")).status()).toBe(400);
});

test("remaining chapter reveals and full reset", async ({ page }) => {
  await page.goto("/demo?chapter=2");
  await page.getByText("Reveal the missing piece").click();
  await expect(
    page.getByText("A list of topics is not a strategy."),
  ).toBeVisible();
  const next = () => page.getByRole("button", { name: "Next chapter" }).click();
  await next();
  await next();
  await page.getByRole("button", { name: "Career", exact: true }).click();
  await expect(page.locator(".query")).toContainText("career");
  await next();
  await page.getByRole("button", { name: /Service leads/ }).click();
  await expect(page.locator("blockquote")).toContainText("enquiries");
  await next();
  await next();
  await page.getByText("Reveal verification checklist").click();
  await expect(page.locator(".research li")).toHaveCount(4);
  await next();
  await page.getByText("Reveal signature series").click();
  await expect(page.getByText(/Website Doctor · permission/)).toBeVisible();
  await next();
  await next();
  await page.getByRole("button", { name: "Course", exact: true }).click();
  await page.getByText("Reveal measures").click();
  await expect(page.locator("blockquote")).toContainText("Enrolments");
  await next();
  for (let i = 0; i < 3; i++)
    await page.getByText("Reveal next milestone").click();
  await expect(page.locator(".milestones>div")).toHaveCount(3);
  await page.getByText("Open discussion").click();
  await expect(page.locator("blockquote")).toContainText("Who approves?");
  await page.getByRole("button", { name: "Experience controls" }).click();
  page.once("dialog", (dialog) => dialog.accept());
  await page.getByText("Reset experience").click();
  await expect(
    page.getByRole("button", { name: "Begin experience" }),
  ).toBeVisible();
});
