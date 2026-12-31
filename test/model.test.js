const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const { marketAnchor, scenarioValues, model, LIMITS } = require("../model.js");

test("base scenario: users and ARR", () => {
  const result = model(scenarioValues("base", null));
  assert.strictEqual(Math.round(result.year3Users), 7800);
  assert.strictEqual(Math.round(result.arr), 3931200);
  assert.strictEqual(result.users.at(-1), 7800);
});

test("activation and retention change the score, not ARR", () => {
  const base = scenarioValues("base", null);
  const better = model({ ...base, activation: 60, retention: 80 });
  assert.strictEqual(better.arr, model(base).arr);
  assert.ok(better.score > model(base).score);
});

test("scenarios are ordered", () => {
  const [stress, base, growth] = ["stress", "base", "growth"].map((n) => model(scenarioValues(n, null)));
  assert.ok(stress.arr < base.arr && base.arr < growth.arr);
  assert.deepStrictEqual([stress.signal, base.signal, growth.signal], ["Hold", "Scale", "Scale"]);
});

test("large and small countries stay inside the slider ranges", () => {
  const large = scenarioValues("base", marketAnchor(1.41e9, 14.7, 700));
  assert.ok(large.tam > 16e6 && large.tam < LIMITS.tam[1]);
  assert.strictEqual(large.price, 5);
  // About 8,300 addressable patients before clamping: raised to the slider minimum.
  const small = scenarioValues("base", marketAnchor(670000, 15.5, 6000));
  assert.strictEqual(small.tam, LIMITS.tam[0]);
  assert.strictEqual(small.price, 40);
});

test("page loads model.js and has every element the script looks up", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  assert.ok(html.includes('<script src="model.js">'));
  const script = html.match(/<script>([\s\S]*)<\/script>/)[1];
  new Function(script);
  for (const [, id] of script.matchAll(/getElementById\("([^"]+)"\)/g)) {
    assert.ok(html.includes(`id="${id}"`), id);
  }
});
