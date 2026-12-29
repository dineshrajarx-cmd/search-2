"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  Grid2X2,
  Maximize,
  LogOut,
  RotateCcw,
  ScanSearch,
  SlidersHorizontal,
  X,
} from "lucide-react";
import titles from "@/lib/titles.json";
import { initial, reduce, type Action, type State } from "@/lib/state";
import Chapters, { Cover, pad } from "./Chapters";

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Search 2.0 home">
      <span className="brandmark">
        <ScanSearch size={24} strokeWidth={2.2} />
      </span>
      SEARCH <b>2.0</b>
    </Link>
  );
}
type Props = {
  mode: "entry" | "demo" | "presenter" | "viewer";
  state?: State;
  update?: (a: Action) => void;
  notes?: string[];
  status?: string;
  busy?: boolean;
  link?: string;
  signOut?: () => void;
};
export default function Experience({
  mode,
  state,
  update,
  notes,
  status,
  busy = false,
  link,
  signOut,
}: Props) {
  const router = useRouter();
  const [local, save] = useState(initial),
    [panel, overlay] = useState<"map" | "notes" | "tools" | null>(null),
    [copied, copyState] = useState(""),
    [full, setFull] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null),
    main = useRef<HTMLElement>(null);
  const s = state ?? local,
    n = s.chapter,
    view = mode === "viewer",
    entry = mode === "entry",
    dark = n === 2 || n === 12;
  const act = (a: Action) => {
    if (view || busy) return;
    if (entry && "go" in a) {
      router.push("/demo?chapter=" + a.go);
      return;
    }
    if (update) update(a);
    else save((x) => reduce(x, a));
  };
  useEffect(() => {
    main.current?.scrollTo(0, 0);
  }, [n]);
  useEffect(() => {
    if (panel) dialog.current?.showModal();
    else dialog.current?.close();
  }, [panel]);
  useEffect(() => {
    const id = requestAnimationFrame(() =>
      setFull(!!document.fullscreenEnabled),
    );
    return () => cancelAnimationFrame(id);
  }, []);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (
        view ||
        busy ||
        panel ||
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        (e.target as HTMLElement)?.closest(
          "input,select,button,textarea,a,[contenteditable=true]",
        )
      )
        return;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        act({
          go: Math.max(0, Math.min(12, n + (e.key === "ArrowRight" ? 1 : -1))),
        });
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  async function copy() {
    try {
      await navigator.clipboard.writeText(link!);
      copyState("Copied audience link");
    } catch {
      copyState(link!);
    }
  }
  return (
    <div className={"shell " + (dark ? "dark" : "")}>
      <header>
        <Brand />
        <div className="mast">
          <span className="live-dot" /> STRATEGY EXPERIENCE
        </div>
        <div className="headtools">
          {!entry && (
            <span className="mode" role="status">
              {status ?? "Demo"}
            </span>
          )}
          {!view && (
            <button className="indexbtn" onClick={() => overlay("map")}>
              <Grid2X2 size={16} />
              <span>Chapter index</span>
            </button>
          )}
          {!entry && (!view || full) && (
            <button
              aria-label="Experience controls"
              onClick={() => overlay("tools")}
            >
              <SlidersHorizontal size={17} />
            </button>
          )}
        </div>
      </header>
      <main ref={main}>
        <div className={"canvas ch" + n} key={n}>
          <div className="folio">
            <span>
              <i /> SEO.COURSE.TAMIL
            </span>
            <span>
              STRATEGY FIELDNOTES <b>/</b> VOL. 02
            </span>
          </div>
          {entry ? (
            <Cover
              entry
              begin={() => router.push("/demo?chapter=1")}
              view={false}
            />
          ) : (
            <>
              <div
                className={n === 0 ? "visually-hidden" : "chaptertag"}
                aria-live="polite"
              >
                Chapter {pad(n)} / {titles[n]}
              </div>
              <fieldset className="story" disabled={busy}>
                <Chapters
                  s={s}
                  act={act}
                  view={view}
                  openMap={() => overlay("map")}
                />
              </fieldset>
            </>
          )}
        </div>
      </main>
      <footer>
        <div className="footname">
          <span className="meta">CHAPTER {pad(n)} / 12</span>
          <strong>{titles[n]}</strong>
        </div>
        <div className="track" aria-label={"Chapter " + n + " of 12"}>
          {titles.map((v, i) => (
            <i className={i <= n ? "on" : ""} key={v} />
          ))}
        </div>
        {!view && (
          <div className="arrows">
            <button
              disabled={n === 0 || busy}
              aria-label="Previous chapter"
              onClick={() => act({ go: n - 1 })}
            >
              <ArrowLeft />
            </button>
            <button
              disabled={n === 12 || busy}
              aria-label="Next chapter"
              onClick={() => act({ go: n + 1 })}
            >
              <ArrowRight />
            </button>
          </div>
        )}
      </footer>
      <dialog
        ref={dialog}
        aria-labelledby="panel-title"
        className={panel === "notes" ? "notes-panel" : ""}
        onCancel={() => overlay(null)}
        onClick={(e) => {
          if (e.target === dialog.current) overlay(null);
        }}
      >
        <div className="dialoghead">
          <h2 id="panel-title">
            {panel === "map"
              ? "Chapter index"
              : panel === "notes"
                ? "Presenter notes"
                : "Experience controls"}
          </h2>
          <button aria-label="Close panel" onClick={() => overlay(null)}>
            <X />
          </button>
        </div>
        {panel === "map" ? (
          <div className="indexlist">
            {titles.map((t, i) => (
              <button
                disabled={busy}
                key={t}
                aria-current={i === n ? "step" : undefined}
                onClick={() => {
                  act({ go: i });
                  overlay(null);
                }}
              >
                <span>{pad(i)}</span>
                {t}
                <ArrowRight size={16} />
              </button>
            ))}
          </div>
        ) : panel === "notes" ? (
          <p lang="ta-Latn">{notes?.[n]}</p>
        ) : (
          <div className="tools">
            {notes && (
              <button onClick={() => overlay("notes")}>
                <BookOpen /> Speaker notes
              </button>
            )}
            {full && (
              <button
                onClick={async () => {
                  overlay(null);
                  try {
                    if (document.fullscreenElement)
                      await document.exitFullscreen();
                    else await document.documentElement.requestFullscreen();
                  } catch {
                    copyState("Fullscreen unavailable");
                    overlay("tools");
                  }
                }}
              >
                <Maximize /> Toggle fullscreen
              </button>
            )}
            {!view && (
              <>
                <button
                  disabled={busy}
                  onClick={() => {
                    act({ reset: "chapter" });
                    overlay(null);
                  }}
                >
                  <RotateCcw /> Reset current chapter
                </button>
                <button
                  disabled={busy}
                  onClick={() => {
                    if (
                      confirm("Reset all chapters and return to the beginning?")
                    ) {
                      act({ reset: "all" });
                      overlay(null);
                    }
                  }}
                >
                  <RotateCcw /> Reset experience
                </button>
              </>
            )}
            {link && (
              <>
                <button onClick={copy}>
                  {copied.startsWith("Copied") ? <Check /> : <Copy />} Copy
                  audience link
                </button>
                <small>Anyone with the link can view this session.</small>
              </>
            )}
            {signOut && (
              <button disabled={busy} onClick={signOut}>
                <LogOut /> Sign out
              </button>
            )}
            <span role="status">{copied}</span>
          </div>
        )}
      </dialog>
    </div>
  );
}
