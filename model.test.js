import test from "node:test";
import assert from "node:assert/strict";
import { calculate, compare, change } from "./src/model.js";
import { defaults as base } from "./src/inputs.js";
const run = (p) => calculate({ ...base, ...p });
function near(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-8);
}
test("analytical example", () => {
  const [water, heat, dye] = run({});
  near(water["Bath · L"], 15);
  near(heat["Useful · kJ"], 1883.7);
  near(heat["Input · kWh"], 1883.7 / 2520);
  near(dye["Dye/bath · g"], 30);
  near(dye["Dye · % OWF"], 3);
});
test("OWF remains independent of liquor ratio", () => {
  const d = run({ mode: "% OWF", dose: 3, ratio: 30, baths: 2, aux: 1 })[2];
  near(d["Dye · g/L"], 1);
  near(d["Batch dye · g"], 60);
  near(d["Chemicals · g/kg"], 120);
});
test("water closure and tariff conversion", () => {
  const r = run({
    baths: 2,
    rinse: 10,
    boundary: "Specified",
    reuse: 25,
    evap: 2,
    retained: 1,
  });
  near(r[0]["Net wastewater · L"], 27);
  near(r[5].Water, 15);
});
test("hold loss, fuel conversion, vessel and fabric", () => {
  const r = run({
    initial: 25,
    target: 35,
    volume: 10,
    loss: 1,
    hold: 10,
    eff: 50,
    source: "Custom fuel",
    lhv: 20,
    vessel: 2,
    fabric: 1,
  });
  near(r[1]["Useful · kJ"], 1048.6);
  near(r[1]["Fuel · kg"], 0.10486);
  near(r[5].Energy, 10.486);
});
test("cost allocation and saleable yield", () => {
  const r = run({ target: 25, yieldPct: 50 });
  near(r[3]["Unit · MMK/kg"], (2000 + 7.5 + 150 + 1000 + 100 + 50) * 2);
});
test("comparison and payback", () => {
  const c = compare(base, { ...base, ratio: 7.5, capital: 10000 });
  near(c.water, -50);
  near(c.energy, 1883.7 / 5040);
  near(c.payback, 10000 / (c.savings * 200));
  assert.equal(compare(base, base).payback, null);
});
test("cycle capacity", () => near(run({})[4]["Complete batches/shift"], 4));
test("reject invalid inputs", () => {
  for (let p of [
    { mass: 0 },
    { target: 10 },
    { eff: 0 },
    { eff: 101 },
    { baths: 1.3 },
    { lhv: 0 },
    { ratio: NaN },
    { dose: -1 },
    { mode: "unknown" },
    { yieldPct: 101 },
    { yieldPct: 0 },
    { volume: 18 },
    { boundary: "Specified", reuse: 100, evap: 1 },
    { price: Infinity },
  ])
    assert.throws(() => run(p));
});
test("discharge requires confirmed boundaries", () => {
  const w = run({ baths: 3, rinse: 5, reuse: 20 })[0];
  near(w["Total process · L"], 50);
  near(w["Freshwater · L"], 40);
  assert.equal(w["Net wastewater · L"], null);
  near(run({ boundary: "Specified" })[0]["Net wastewater · L"], 15);
});
test("signed changes distinguish missing and zero baselines", () => {
  assert.deepEqual(change(0, 2), { absolute: 2, percent: null });
  assert.deepEqual(change(null, 2), { absolute: null, percent: null });
  assert.deepEqual(change(20, 15), { absolute: -5, percent: -25 });
});
test("matched dose sweeps separate concentration from OWF", () => {
  near(run({ ratio: 30 })[2]["Batch dye · g"], 60);
  near(run({ ratio: 30, mode: "% OWF", dose: 3 })[2]["Batch dye · g"], 30);
});

import { example, cost, saving, reduction, metrics } from "./src/study.js";
test("Published budgets and recipe invariants", () => {
  const { A, B, C } = example();
  near(cost(A), 3382.25);
  near(metrics(A)["Unit cost · MMK/kg"], 3382.25 / 0.95);
  near(calculate(A)[3]["Saleable · kg"], 0.95);
  for (const p of [B, C]) {
    near(metrics(p)["Bath · L"], 10);
    near(metrics(p)["Bath heating input · kWh"], 1255.8 / 2520);
  }
  near(cost(B), 3304 + 5 / 6);
  near(cost(C), 3354 + 5 / 6);
  near(saving(A, B), 77 + 5 / 12);
  near(saving(A, C), 27 + 5 / 12);
  near(reduction(A, C), (100 * (27 + 5 / 12)) / 3382.25);
  near(metrics(B)["Batch dye · g"], 20);
  near(metrics(C)["Batch dye · g"], 30);
  near(metrics(C)["Concentration · g/L"], 3);
});
test("Malformed numbers and impossible water balances", () => {
  for (const ratio of [0, -1, "", NaN, Infinity, null])
    assert.throws(() => run({ ratio }));
  assert.throws(() => run({ boundary: "Specified", retained: 12, reuse: 50 }));
});
test("fixed heat halves fuel when efficiency doubles", () => {
  const fuel = (eff) => run({ eff, source: "Custom fuel", lhv: 20 })[1];
  near(fuel(40)["Fuel · kg"], 1883.7 / 8000);
  near(fuel(80)["Fuel · kg"], fuel(40)["Fuel · kg"] / 2);
  near(fuel(80)["Sensible · kJ"], fuel(40)["Sensible · kJ"]);
});
test("fuel price increase passes through in proportion to fuel mass", () => {
  const batch = (price) => run({ price, source: "Custom fuel", yieldPct: 80 });
  near(
    batch(200)[3]["Unit · MMK/kg"] - batch(100)[3]["Unit · MMK/kg"],
    (100 * batch(100)[1]["Fuel · kg"]) / 0.8,
  );
});
