"use client";
import { useEffect, useState } from "react";
import Experience from "./Experience";
import Setup from "./Setup";
import { newer, snapshot, type Snapshot } from "@/lib/state";
export default function Viewer({ id }: { id: string }) {
  const [data, save] = useState<Snapshot | null>(null),
    [status, label] = useState("Syncing"),
    [gone, end] = useState(false);
  useEffect(() => {
    let active = true,
      timer: ReturnType<typeof setTimeout>,
      controller: AbortController | null = null,
      failures = 0;
    async function poll() {
      clearTimeout(timer);
      controller?.abort();
      const request = new AbortController();
      controller = request;
      try {
        const res = await fetch("/api/live/" + id, {
          cache: "no-store",
          signal: AbortSignal.any([request.signal, AbortSignal.timeout(8000)]),
        });
        if (!active || request.signal.aborted) return;
        if (res.status === 404 || res.status === 400) {
          end(true);
          return;
        }
        if (!res.ok) throw Error();
        const next = snapshot.parse(await res.json());
        if (!active || request.signal.aborted) return;
        save((old) => newer(old, next));
        label("Live");
        failures = 0;
      } catch {
        if (!active || request.signal.aborted) return;
        label(++failures >= 2 ? "Reconnecting" : "Syncing");
      }
      if (active && !request.signal.aborted)
        timer = setTimeout(poll, document.hidden ? 6000 : 1000);
    }
    void poll();
    document.addEventListener("visibilitychange", poll);
    window.addEventListener("focus", poll);
    window.addEventListener("online", poll);
    return () => {
      active = false;
      clearTimeout(timer);
      controller?.abort();
      document.removeEventListener("visibilitychange", poll);
      window.removeEventListener("focus", poll);
      window.removeEventListener("online", poll);
    };
  }, [id]);
  if (gone)
    return (
      <Setup title="Session unavailable">
        <p>Ask the presenter for the current audience link.</p>
      </Setup>
    );
  if (!data)
    return (
      <Setup title={status}>
        <p role="status">Waiting for the presenter’s saved session.</p>
      </Setup>
    );
  return <Experience mode="viewer" state={data.state} status={status} />;
}
