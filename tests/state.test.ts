import { strict as assert } from "node:assert";
import test from "node:test";
import { initial, reduce, schema, newer, snapshot } from "../lib/state";
test("chapter bounds and isolated resets", () => {
  let s = reduce(initial, { go: 35 });
  assert.equal(s.chapter, 12);
  s = reduce(s, { set: { final: true, stage: 2 } });
  s = reduce(s, { reset: "chapter" });
  assert.equal(s.chapters.final, false);
  assert.equal(s.chapters.stage, 2);
  assert.deepEqual(reduce(s, { reset: "all" }), initial);
  assert.equal(reduce(s, { go: -1 }).chapter, 0);
});
test("transfers conserve integer allocations including empty sources", () => {
  let s = initial;
  for (let k = 0; k < 200; k++) {
    s = reduce(s, { transfer: [k % 7, (k + 2) % 7] });
    assert.equal(
      s.chapters.mix.reduce((a, b) => a + b),
      20,
    );
    assert.ok(s.chapters.mix.every((n) => Number.isInteger(n) && n >= 0));
  }
  for (let i = 0; i < 21; i++) s = reduce(s, { transfer: [0, 1] });
  assert.equal(s.chapters.mix[0], 0);
  assert.equal(initial.chapters.mix[0], 5);
});
test("filters preserve compatible choices and clear incompatible ones", () => {
  const s = reduce(initial, {
    set: { lab: { ...initial.chapters.lab, selected: "01" } },
  });
  assert.equal(reduce(s, { filter: "GEO" }).chapters.lab.selected, "01");
  assert.equal(reduce(s, { filter: "Career" }).chapters.lab.selected, null);
});
test("strict schema rejects partial states, unknown fields, invalid enums and mix", () => {
  for (const v of [
    {},
    { ...initial, notes: "private" },
    { ...initial, chapter: 13 },
    ...[
      { mix: [1, 2] },
      { mix: [5, 5, 4, 2, 2, 1, 2] },
      { cadence: 4 },
      { lab: { ...initial.chapters.lab, selected: "88" } },
      { stage: 1.2 },
      { secret: "x" },
    ].map((part) => ({
      ...initial,
      chapters: { ...initial.chapters, ...part },
    })),
  ])
    assert.equal(schema.safeParse(v).success, false);
});
test("newer snapshots only; no audience identity fields", () => {
  const s = { state: initial, revision: 2, updated_at: "2026-01-01T00:00:00Z" };
  assert.equal(newer(null, s), s);
  assert.equal(newer(s, { ...s, revision: 1 }), s);
  assert.equal(newer(s, { ...s, revision: 3 }).revision, 3);
  assert.equal(snapshot.safeParse({ ...s, owner_id: "42" }).success, false);
});
