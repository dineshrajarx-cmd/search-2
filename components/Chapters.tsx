"use client";
import { useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  Check,
  ChevronLeft,
  ChevronRight,
  ScanLine,
  Search,
  Sparkles,
} from "lucide-react";
import Lens from "./Lens";
import concepts from "@/lib/concepts.json";
import script from "@/lib/script.json";
import {
  categories,
  mixDefault,
  type State,
  type Action,
  type Fields,
} from "@/lib/state";
export const pad = (n: number) => String(n).padStart(2, "0");
const pillars = [
  "SEO news & Google updates",
  "GEO, AEO & AI search",
  "Advanced practical SEO",
  "Experiments & case studies",
  "Business growth",
  "Career & industry skills",
  "Direct promotion",
];
const colors = [
  "#c6f65b",
  "#c8b4ff",
  "#ffc38b",
  "#bce7fa",
  "#f7c8dc",
  "#d0d0bc",
  "#f2dc7c",
];
const topics = [
  "What is SEO?",
  "What is keyword research?",
  "On-page vs off-page SEO",
  "What are backlinks?",
  "Top SEO tools",
  "SEO vs Google Ads",
  "What is technical SEO?",
  "Benefits of SEO",
  "Common SEO mistakes",
  "How to rank on Google?",
];
const jobs = {
  Authority: "Google ranking vs AI citations — what is actually measurable?",
  "Service leads": "Traffic is growing. Why aren’t enquiries growing?",
  "Course interest":
    "What should an SEO professional learn beyond keyword research?",
  Discovery:
    "Same question, three AI engines — how would we compare their answers?",
};
const phases = [
  "Establish a rhythm and measure the baseline.",
  "Repeat effective angles and improve the calls to action.",
  "Refine conversion paths and repeat proven series.",
];
const week = [
  "A verified Search Brief, or the evergreen update checklist",
  "Traffic vs enquiries",
  "AI brand visibility",
  "Compare three AI engines after testing",
  "SEO skills beyond keywords",
];
export function Cover({
  entry,
  begin,
  view,
}: {
  entry: boolean;
  begin: () => void;
  view: boolean;
}) {
  return (
    <div className="cover">
      <div className="cover-copy">
        <div className="eyebrow">
          <i /> CHAPTER 00 <span>/</span> PROLOGUE
        </div>
        <h1>
          Let’s talk
          <br />
          about
          <br />
          <em>content.</em>
          <svg viewBox="0 0 75 75" className="burst" aria-hidden="true">
            {Array.from({ length: 12 }, (_, i) => (
              <path
                key={i}
                d="M36 4h4l-1 28h-2z"
                transform={`rotate(${i * 30} 38 38)`}
              />
            ))}
          </svg>
        </h1>
        <h2>But not the usual kind.</h2>
        <p>A strategy designed around your brand.</p>
        {!view && (
          <div className="cover-actions">
            <button className="primary" onClick={begin}>
              Begin experience <ArrowRight size={18} />
            </button>
            {entry && (
              <a className="textlink" href="/presenter">
                Presenter entry <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        )}
      </div>
      <Lens />
    </div>
  );
}
export default function Chapters({
  s,
  act,
  view,
  openMap,
}: {
  s: State;
  act: (a: Action) => void;
  view: boolean;
  openMap: () => void;
}) {
  const c = s.chapters,
    set = (v: Partial<Fields>) => act({ set: v }),
    lab = c.lab,
    editLab = (v: Partial<typeof lab>) => set({ lab: { ...lab, ...v } });
  const [from, source] = useState(0),
    [to, dest] = useState(1);
  const action = (label: string, fn: () => void) =>
    !view && (
      <button className="primary" onClick={fn}>
        {label} <ArrowRight size={17} />
      </button>
    );
  function choices<T extends string | number>(
    items: readonly T[],
    active: T,
    change: (item: T) => void,
  ) {
    return (
      <div className="choices">
        {items.map((item) =>
          view ? (
            <span key={item} className={item === active ? "selected" : ""}>
              {item}
            </span>
          ) : (
            <button
              aria-pressed={item === active}
              key={item}
              className={item === active ? "selected" : ""}
              onClick={() => change(item)}
            >
              {item}
            </button>
          ),
        )}
      </div>
    );
  }
  switch (s.chapter) {
    case 0:
      return <Cover entry={false} view={view} begin={() => act({ go: 1 })} />;
    case 1:
      return (
        <>
          <h1>
            Need content?
            <br />
            <em>Ask AI.</em>
          </h1>
          <div className="prompt">
            <div className="meta">
              <Sparkles size={14} /> Scripted simulation
            </div>
            <p>Give me 10 Instagram content ideas about SEO.</p>
            {c.stage < 2 &&
              action(c.stage ? "Try another brand" : "Generate ideas", () =>
                set({ stage: c.stage + 1 }),
              )}
          </div>
          {c.stage > 0 && (
            <div className="newspapers">
              {Array.from({ length: c.stage }, (_, i) => (
                <section key={i}>
                  <h2>Brand {i ? "B" : "A"}</h2>
                  <ol>
                    {topics.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ol>
                </section>
              ))}
            </div>
          )}
          {c.stage === 2 && <h2>Same topics. Different brands.</h2>}
        </>
      );
    case 2:
      return (
        <div className="silence">
          <h1>
            If anyone can publish it,
            <br />
            <em>why should they follow you?</em>
          </h1>
          {c.conclusion ? (
            <>
              <h2>A list of topics is not a strategy.</h2>
              <p>AI is a tool. Context makes it useful.</p>
            </>
          ) : (
            action("Reveal the missing piece", () => set({ conclusion: true }))
          )}
        </div>
      );
    case 3:
      return (
        <>
          <h1>
            A brand with <em>two goals.</em>
          </h1>
          <div className="split">
            <div className="orbit">
              <strong>@seo.course.tamil</strong>
              {[
                "~18K followers",
                "Tamil + Tanglish",
                "Face-camera expertise",
                "Services + courses",
              ].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <section>
              <div className="meta">Reported brand context</div>
              <h2>Who are we speaking to?</h2>
              {choices(
                ["Business owners", "Learners"] as const,
                c.audience,
                (audience) => set({ audience }),
              )}
              <p>
                {c.audience === "Learners"
                  ? "Course enrolments start with relevant skills, practice and trustworthy guidance."
                  : "Service enquiries start with visibility, qualified leads and credible expertise."}
              </p>
            </section>
          </div>
        </>
      );
    case 4:
      return (
        <>
          <h1>
            One question.
            <br />
            <em>Many places to search.</em>
          </h1>
          {choices(["Business", "Career"] as const, c.query, (query) =>
            set({ query }),
          )}
          <div className="query">
            <Search />{" "}
            {c.query === "Business"
              ? "How can I get more customers for my website?"
              : "Which skills should I learn for a career in SEO?"}
          </div>
          <div className="routes" key={c.query}>
            {["Google Search", "AI answers", "YouTube", "Social discovery"].map(
              (v, i) => (
                <div key={v} style={{ borderColor: colors[i] }}>
                  <b>{v}</b>
                  <p>
                    {
                      (c.query === "Business"
                        ? [
                            "Find a local SEO guide",
                            "Compare customer discovery paths",
                            "Watch a site diagnosis",
                            "Save an enquiry checklist",
                          ]
                        : [
                            "Explore skills by role",
                            "Compare learning paths",
                            "Follow a practical audit",
                            "Discover a Tamil explainer",
                          ])[i]
                    }
                  </p>
                </div>
              ),
            )}
          </div>
          <small>Illustrative discovery journey. Platform results vary.</small>
        </>
      );
    case 5:
      return (
        <>
          <h1>
            Every reel <em>has a job.</em>
          </h1>
          <div className="tickets">
            {(Object.keys(jobs) as (keyof typeof jobs)[]).map((o, i) => (
              <button
                disabled={view}
                aria-pressed={c.objective === o}
                key={o}
                style={{ background: colors[i] }}
                onClick={() => set({ objective: o })}
              >
                <span className="meta">PURPOSE / {pad(i + 1)}</span>
                <b>{o}</b>
                {c.objective === o ? <Check /> : <ArrowDownRight />}
              </button>
            ))}
          </div>
          <blockquote>{jobs[c.objective]}</blockquote>
        </>
      );
    case 6:
      return (
        <>
          <h1>
            Timely enough to matter.
            <br />
            <em>Deep enough to remember.</em>
          </h1>
          <p>Content DNA · Proposed 20-reel reference mix per four weeks.</p>
          <div className="ribbon">
            {c.mix.map(
              (n, i) =>
                n > 0 && (
                  <span style={{ flex: n, background: colors[i] }} key={i}>
                    {n}
                  </span>
                ),
            )}
          </div>
          <div className="legend">
            {pillars.map((p, i) => (
              <div key={p}>
                <i style={{ background: colors[i] }} />
                {p}
                <b>
                  {c.mix[i]} · {c.mix[i] * 5}%
                </b>
              </div>
            ))}
          </div>
          {!view && (
            <div className="transfer">
              {[
                ["From", from, source],
                ["To", to, dest],
              ].map((row, i) => (
                <label key={i}>
                  {String(row[0])}
                  <select
                    value={Number(row[1])}
                    onChange={(e) => (i ? dest : source)(+e.target.value)}
                  >
                    {pillars.map((p, i) => (
                      <option key={p} value={i}>
                        {p}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
              <button
                disabled={from === to || !c.mix[from]}
                onClick={() => act({ transfer: [from, to] })}
              >
                Transfer one reel
              </button>
              <button onClick={() => set({ mix: mixDefault })}>
                Reset mix
              </button>
            </div>
          )}
        </>
      );
    case 7:
      return (
        <>
          <h1>
            Before the camera <em>turns on.</em>
          </h1>
          <div className="pipeline">
            {[
              "Discover",
              "Verify",
              "Filter",
              "Develop angle",
              "Write",
              "Expert review",
            ].map((v, i) => (
              <div key={v}>
                <span>{pad(i + 1)}</span>
                {v}
              </div>
            ))}
          </div>
          <div className="split">
            <section>
              <h2>Research sources</h2>
              {Object.entries({
                "Google Search Central":
                  "https://developers.google.com/search/blog",
                "Search Status Dashboard": "https://status.search.google.com/",
                "Bing Webmaster Blog": "https://blogs.bing.com/webmaster",
                "OpenAI News": "https://openai.com/news/",
              }).map(([name, url]) => (
                <a
                  className="source"
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {name}
                  <ArrowUpRight size={16} />
                </a>
              ))}
              <p>
                Also review original studies and reputable SEO publications.
              </p>
            </section>
            <section className="research">
              <ScanLine />
              <h2>Do different AI engines cite different sources?</h2>
              {action(
                c.checklist
                  ? "Close checklist"
                  : "Reveal verification checklist",
                () => set({ checklist: !c.checklist }),
              )}
              {c.checklist && (
                <ol>
                  <li>Trace each claim to its primary source.</li>
                  <li>Record date, settings and exact query.</li>
                  <li>Compare cited evidence and audience impact.</li>
                  <li>Request expert review before filming.</li>
                </ol>
              )}
            </section>
          </div>
        </>
      );
    case 8:
      return (
        <>
          <h1>
            The content <em>lab.</em>
          </h1>
          <p>A bank of ideas with intent. Twelve proposed editorial angles.</p>
          {choices(categories, lab.filter, (filter) => act({ filter }))}
          <div className="concepts">
            {concepts
              .filter((x) => lab.filter === "All" || lab.filter === x.category)
              .map((x) => (
                <article
                  key={x.id}
                  style={{ background: colors[(+x.id - 1) % 7] }}
                >
                  <button
                    disabled={view}
                    aria-expanded={lab.selected === x.id}
                    onClick={() =>
                      editLab({ selected: lab.selected === x.id ? null : x.id })
                    }
                  >
                    <span className="meta">
                      {x.id} / {x.category}
                    </span>
                    <b>{x.title}</b>
                    <span>{lab.selected === x.id ? "−" : "+"}</span>
                  </button>
                  {lab.selected === x.id && (
                    <div>
                      <i>{x.hook}</i>
                      <p>
                        <strong>Purpose</strong> · {x.goal}
                      </p>
                      <p>{x.validation}</p>
                    </div>
                  )}
                </article>
              ))}
          </div>
          <div className="split reel">
            <section>
              <div className="meta">Featured concept / 02</div>
              <h2>Inside the reel.</h2>
              <p>
                40–50 seconds · Face-camera storyboard. Expert review before
                recording.
              </p>
              {action(
                lab.series
                  ? "Hide signature series"
                  : "Reveal signature series",
                () => editLab({ series: !lab.series }),
              )}
              {lab.series && (
                <ul>
                  {[
                    "Search Brief · verified updates",
                    "Future of Search · GEO and AI",
                    "SEO Lab · experiments",
                    "Website Doctor · permission-based audits",
                    "Search Reality Check · myths and opinions",
                  ].map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              )}
            </section>
            <section className="phone">
              <div className="meta">STORYBOARD / {pad(lab.reel + 1)} OF 04</div>
              <h2>{script[lab.reel][0]}</h2>
              <p>{script[lab.reel][1]}</p>
              {!view && (
                <div>
                  <button
                    aria-label="Previous reel step"
                    disabled={!lab.reel}
                    onClick={() => editLab({ reel: lab.reel - 1 })}
                  >
                    <ChevronLeft />
                  </button>
                  <button
                    aria-label="Next reel step"
                    disabled={lab.reel === 3}
                    onClick={() => editLab({ reel: lab.reel + 1 })}
                  >
                    <ChevronRight />
                  </button>
                </div>
              )}
            </section>
          </div>
        </>
      );
    case 9:
      return (
        <>
          <h1>
            A rhythm we can <em>actually sustain.</em>
          </h1>
          <div className="cadence">
            <section>
              <span className="meta">Proposed reels / week</span>
              {choices([3, 5] as const, c.cadence, (cadence) =>
                set({ cadence }),
              )}
            </section>
            <strong>{c.cadence * 4}</strong>
            <span>
              reels per
              <br />
              four weeks
            </span>
          </div>
          <div className="week">
            {(c.cadence === 5 ? [0, 1, 2, 3, 4] : [0, 2, 4]).map((i) => (
              <div key={i}>
                <small>{["MON", "TUE", "WED", "THU", "FRI"][i]}</small>
                <b>
                  {
                    [
                      "Search Brief",
                      "Business / SEO",
                      "Future of Search",
                      "Practical experiment",
                      "Authority or conversion",
                    ][i]
                  }
                </b>
                {c.week && <p>{week[i]}</p>}
              </div>
            ))}
          </div>
          <p>
            Swap timely topics as needed. Validate publishing times with
            Insights.
          </p>
          {action(c.week ? "Hide example week" : "Reveal example week", () =>
            set({ week: !c.week }),
          )}
        </>
      );
    case 10:
      return (
        <>
          <h1>
            Attention is the beginning.
            <br />
            <em>Trust is the bridge.</em>
          </h1>
          {choices(["Service", "Course"] as const, c.lane, (lane) =>
            set({ lane }),
          )}
          <div className="journey">
            {[
              "Relevant reel",
              "Profile / DM",
              "Qualified conversation",
              c.lane === "Service"
                ? "Service consultation"
                : "Course information",
              c.lane === "Service" ? "Client decision" : "Enrolment decision",
            ].map((x, i) => (
              <div key={x}>
                <span>{pad(i + 1)}</span>
                <b>{x}</b>
                <ArrowRight />
              </div>
            ))}
          </div>
          <h2>DM {c.lane === "Service" ? "AUDIT" : "COURSE"}</h2>
          <p>
            {c.lane === "Service"
              ? "Confirm audit scope and availability before offering it."
              : "Confirm syllabus and course availability before inviting enquiries."}
          </p>
          {action(c.metrics ? "Hide measures" : "Reveal measures", () =>
            set({ metrics: !c.metrics }),
          )}
          {c.metrics && (
            <blockquote>
              Reach → Watch time → Saves & shares → Profile visits → Qualified
              DMs → {c.lane === "Service" ? "Consultations" : "Enrolments"} →
              Sales
            </blockquote>
          )}
        </>
      );
    case 11:
      return (
        <>
          <h1>
            Start. Learn. <em>Refine.</em>
          </h1>
          <div className="milestones">
            {phases.slice(0, c.milestone).map((x, i) => (
              <div key={x}>
                <strong>{pad(i + 1)}</strong>
                <section>
                  <small>
                    DAYS {i * 30 + 1}–{(i + 1) * 30}
                  </small>
                  <h2>{x}</h2>
                </section>
              </div>
            ))}
          </div>
          <div className="buttons">
            {c.milestone < 3 &&
              action("Reveal next milestone", () =>
                set({ milestone: c.milestone + 1 }),
              )}
            {action(c.discussion ? "Close discussion" : "Open discussion", () =>
              set({ discussion: !c.discussion }),
            )}
          </div>
          {c.discussion && (
            <blockquote>
              Which cadence fits? What can we offer? When can we shoot? Who
              approves? Who can share Insights?
            </blockquote>
          )}
        </>
      );
    default:
      return (
        <div className="silence">
          <Asterisk size={58} />
          <h1>Don’t just follow the future of search.</h1>
          {c.final ? (
            <>
              <h2 className="final">Be the voice that explains it.</h2>
              <p>SEARCH 2.0 / Designed for SEO.COURSE.TAMIL</p>
              {!view && (
                <div className="buttons">
                  {action("Replay experience", () => act({ reset: "all" }))}
                  <button onClick={openMap}>Chapter map</button>
                </div>
              )}
            </>
          ) : (
            action("Reveal the final line", () => set({ final: true }))
          )}
        </div>
      );
  }
}
