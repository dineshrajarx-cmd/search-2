import { z } from "zod";
import concepts from "./concepts.json";
export const mixDefault = [5, 5, 4, 2, 2, 1, 1];
export const categories = ["All", ...new Set(concepts.map((c) => c.category))];
const step = (max: number) => z.number().int().min(0).max(max);
const lab = z
  .strictObject({
    filter: z.string().refine((s) => categories.includes(s)),
    selected: z.string().nullable(),
    series: z.boolean(),
    reel: step(3),
  })
  .refine(
    (s) =>
      s.selected === null ||
      concepts.some(
        (c) =>
          c.id === s.selected &&
          (s.filter === "All" || c.category === s.filter),
      ),
  );
const fields = z.strictObject({
  stage: step(2),
  conclusion: z.boolean(),
  audience: z.enum(["Business owners", "Learners"]),
  query: z.enum(["Business", "Career"]),
  objective: z.enum([
    "Authority",
    "Service leads",
    "Course interest",
    "Discovery",
  ]),
  mix: z
    .array(step(20))
    .length(7)
    .refine((m) => m.reduce((a, b) => a + b, 0) === 20),
  checklist: z.boolean(),
  lab,
  cadence: z.union([z.literal(3), z.literal(5)]),
  week: z.boolean(),
  lane: z.enum(["Service", "Course"]),
  metrics: z.boolean(),
  milestone: step(3),
  discussion: z.boolean(),
  final: z.boolean(),
});
export const schema = z.strictObject({
  schemaVersion: z.literal(1),
  chapter: step(12),
  chapters: fields,
});
export type State = z.infer<typeof schema>;
export type Fields = State["chapters"];
export const initial: State = {
  schemaVersion: 1,
  chapter: 0,
  chapters: {
    stage: 0,
    conclusion: false,
    audience: "Business owners",
    query: "Business",
    objective: "Authority",
    mix: mixDefault,
    checklist: false,
    lab: { filter: "All", selected: null, series: false, reel: 0 },
    cadence: 5,
    week: false,
    lane: "Service",
    metrics: false,
    milestone: 0,
    discussion: false,
    final: false,
  },
};
const keys: (keyof Fields)[][] = [
  [],
  ["stage"],
  ["conclusion"],
  ["audience"],
  ["query"],
  ["objective"],
  ["mix"],
  ["checklist"],
  ["lab"],
  ["cadence", "week"],
  ["lane", "metrics"],
  ["milestone", "discussion"],
  ["final"],
];
export type Action =
  | { go: number }
  | { set: Partial<Fields> }
  | { transfer: [number, number] }
  | { filter: string }
  | { reset: "all" | "chapter" };
export function reduce(s: State, a: Action): State {
  let c = { ...s.chapters };
  if ("go" in a)
    return schema.parse({ ...s, chapter: Math.min(12, Math.max(0, a.go)) });
  if ("reset" in a) {
    if (a.reset === "all") return structuredClone(initial);
    c = {
      ...c,
      ...Object.fromEntries(
        keys[s.chapter].map((k) => [k, initial.chapters[k]]),
      ),
    };
  } else if ("transfer" in a) {
    const [from, to] = a.transfer,
      m = [...c.mix];
    if (
      !Number.isInteger(from) ||
      !Number.isInteger(to) ||
      from < 0 ||
      to < 0 ||
      from > 6 ||
      to > 6 ||
      from === to ||
      m[from] === 0
    )
      return s;
    m[from]--;
    m[to]++;
    c.mix = m;
  } else if ("filter" in a) {
    const selected = concepts.find((x) => x.id === c.lab.selected);
    c.lab = {
      ...c.lab,
      filter: a.filter,
      selected:
        a.filter === "All" || selected?.category === a.filter
          ? c.lab.selected
          : null,
    };
  } else c = { ...c, ...a.set };
  return schema.parse({ ...s, chapters: c });
}
export const snapshot = z.strictObject({
  state: schema,
  revision: z.number().int().nonnegative().safe(),
  updated_at: z.iso.datetime({ offset: true }),
});
export type Snapshot = z.infer<typeof snapshot>;
export function newer(current: Snapshot | null, incoming: Snapshot) {
  return !current || incoming.revision > current.revision ? incoming : current;
}
