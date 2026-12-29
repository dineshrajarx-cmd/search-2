"use client";
import { useEffect, useRef, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { snapshot, reduce, type Action } from "@/lib/state";
import Experience from "./Experience";
import Setup from "./Setup";
const row = snapshot.extend({ id: z.uuid() });
type Row = z.infer<typeof row>;
export default function Presenter({ notes }: { notes: string[] }) {
  const [db] = useState(() =>
    createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    ),
  );
  const [user, identify] = useState<string | null>(null),
    [loading, load] = useState(true),
    [s, save] = useState<Row | null>(null),
    [error, report] = useState(""),
    [busy, lock] = useState(false);
  const pending = useRef(false);
  useEffect(() => {
    const { data } = db.auth.onAuthStateChange((event, session) => {
      if (event === "TOKEN_REFRESHED" || event === "USER_UPDATED") return;
      identify(session?.user.id ?? null);
      if (!session) save(null);
      if (event === "INITIAL_SESSION")
        load(
          Boolean(
            session &&
            sessionStorage.getItem("search-session-" + session.user.id),
          ),
        );
    });
    return () => data.subscription.unsubscribe();
  }, [db]);
  useEffect(() => {
    if (!user) return;
    let active = true;
    const id = sessionStorage.getItem("search-session-" + user);
    if (!id) return;
    db.from("presentation_sessions")
      .select("id,state,revision,updated_at")
      .eq("id", id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active) return;
        load(false);
        const parsed = row.safeParse(data);
        if (parsed.success) save(parsed.data);
        else if (error)
          report("Could not restore the session. Refresh to retry.");
      });
    return () => {
      active = false;
    };
  }, [db, user]);
  async function write(action?: Action) {
    if (pending.current || !user) return;
    pending.current = true;
    lock(true);
    report("");
    try {
      const { data } = await db.auth.getSession();
      if (!data.session) throw Error("Sign in again.");
      const response = await fetch("/api/sessions", {
        method: action ? "PATCH" : "POST",
        headers: {
          Authorization: "Bearer " + data.session.access_token,
          "Content-Type": "application/json",
        },
        body:
          action && s
            ? JSON.stringify({
                id: s.id,
                expectedRevision: s.revision,
                state: reduce(s.state, action),
              })
            : undefined,
        signal: AbortSignal.timeout(10000),
      });
      if (response.status === 409 && s) {
        const { data, error } = await db
          .from("presentation_sessions")
          .select("id,state,revision,updated_at")
          .eq("id", s.id)
          .maybeSingle();
        if (error) throw Error("Refresh to restore the latest revision.");
        if (data) save(row.parse(data));
        else {
          save(null);
          sessionStorage.removeItem("search-session-" + user);
        }
        throw Error("Session changed. Review the current state and retry.");
      }
      const body = await response.json();
      if (!response.ok) throw Error(body.error ?? "Write failed");
      const saved = row.parse(body);
      sessionStorage.setItem("search-session-" + user, saved.id);
      save(saved);
    } catch (e) {
      report(
        e instanceof Error ? e.message : "Unable to save. Retry your action.",
      );
    } finally {
      pending.current = false;
      lock(false);
    }
  }
  if (loading)
    return (
      <Setup title="Checking sign-in">
        <p>Opening presenter controls…</p>
      </Setup>
    );
  if (!user)
    return (
      <Setup title="Presenter entry">
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            lock(true);
            try {
              const { error } = await db.auth.signInWithPassword({
                email: String(f.get("email")),
                password: String(f.get("password")),
              });
              report(error?.message ?? "");
            } catch {
              report("Sign-in unavailable. Try again.");
            } finally {
              lock(false);
            }
          }}
        >
          <label>
            Email
            <input name="email" type="email" autoComplete="username" required />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              required
            />
          </label>
          <button className="primary" disabled={busy}>
            Sign in
          </button>
        </form>
        <p role="alert">{error}</p>
      </Setup>
    );
  if (!s)
    return (
      <Setup title="Start a live session">
        <p>Anyone with your audience link can follow this session.</p>
        <div className="buttons">
          <button className="primary" disabled={busy} onClick={() => write()}>
            Create session
          </button>
          <button onClick={() => db.auth.signOut()}>Sign out</button>
        </div>
        <p role="alert">{error}</p>
      </Setup>
    );
  return (
    <>
      {error && (
        <div role="alert" className="notice">
          {error}
        </div>
      )}
      <Experience
        mode="presenter"
        signOut={async () => {
          const { error } = await db.auth.signOut();
          if (error) report(error.message);
        }}
        state={s.state}
        update={write}
        notes={notes}
        busy={busy}
        link={location.origin + "/live/" + s.id}
        status={busy ? "Saving" : "Presenter"}
      />
    </>
  );
}
