import test from "node:test";
import assert from "node:assert/strict";
import "../flotte.js";
import "../rechnung.js";
const f = id => FLOTTE.find(x => x.id === id);
const nah = (a, b, d = 0.01) => assert.ok(Math.abs(a - b) < d, `${a} statt ${b}`);
const lage = (id, e) => WB.rechne(f(id), e).start.lage;

// Rechenbeispiele aus den Flughandbüchern, mit dem dort genannten Leergewicht
const beispiel = (id, leer, moment, e, kg, m, d) => test(`Handbuchbeispiel ${id}`, () => {
  const r = WB.rechne({ ...f(id), leer, moment, einzieh: 0 }, e).start; nah(r.kg, kg, 0.5); nah(r.moment, m, d); assert.notEqual(r.lage, "vorn"); assert.notEqual(r.lage, "hinten");
});
beispiel("D-WT", 350, 922.90, { pilot: 90, copilot: 81, bag2: 6, bag1: 10, sprit: 80 }, 594.6, 1660.17, 0.1);
beispiel("D-TR", 560, 133.8, { pilot: 154, hinten: 66, bag1: 40, sprit: 80 / 0.72 }, 900, 441, 0.2);
beispiel("D-BA", 515, 392, { pilot: 154, bag1: 24, sprit: 93 }, 760, 654, 2);
beispiel("D-FF", 713, 1526.68, { pilot: 154, hinten: 154, bag1: 40, sprit: 136 / 0.72 }, 1197, 2776.85, 0.5);

test("Leergewichte entsprechen den Wägeberichten", () => {
  for (const [id, kg, arm] of [["D-BA", 545.8, 0.802], ["D-HA", 555, 0.791], ["D-WT", 356.8, 2.638], ["D-FF", 777.8, 2.14665], ["D-QA", 802.4, 1.037]]) {
    const r = WB.rechne(f(id), {}).start; nah(r.kg, kg); nah(r.arm, arm, 0.001);
  }
});
test("D-WT: leichter Pilot mit vollem Tank ist zu weit vorn", () => {
  assert.equal(lage("D-WT", { pilot: 70, sprit: 119 }), "vorn");
  assert.equal(lage("D-WT", { pilot: 90, copilot: 80, sprit: 80 }), "ok");
  assert.equal(lage("D-WT", {}), "leicht");
});
test("Überladung und Schwerpunktlage", () => {
  assert.equal(lage("D-BA", { pilot: 90, copilot: 90, sprit: 93 }), "schwer");
  assert.equal(lage("D-BA", { pilot: 80, sprit: 60 }), "ok");
  assert.equal(lage("D-QA", { pilot: 60, bag2: 150 }), "hinten");
});
test("D-FF: eingefahrenes Fahrwerk verschiebt den Schwerpunkt nach hinten", () => {
  const x = { ...f("D-FF"), leer: 1000, moment: 2355 };
  assert.equal(WB.rechne(x, {}).start.lage, "hinten");
  assert.equal(WB.rechne({ ...x, einzieh: 0 }, {}).start.lage, "ok");
});
test("D-QA: Tank, Dichte und Grenzen laut Diesel-Anhang und Handbuch", () => {
  const q = f("D-QA"), r = WB.rechne(q, { sprit: 168.8 }); nah(r.start.kg, 802.4 + 141.792);
  nah(WB.grenzen(q, 2450 * 0.453592 - 0.31)[0], 1.016, 0.001); nah(WB.grenzen(q, 2200 * 0.453592)[0], 37.5 * 0.0254, 0.001);
});
test("Sichere Flugzeit: D-BA voll, 2 h Reise ergibt 3:24 h, längere Reserve verkürzt sie", () => {
  const e = { reise: 120, rollen: 3, anflug: 10, reserve: 30, sprit: 93 };
  assert.equal(Math.floor(WB.rechne(f("D-BA"), e).sicherMin), 204);
  assert.equal(Math.floor(WB.rechne(f("D-BA"), { ...e, reserve: 45 }).sicherMin), 189);
  assert.equal(WB.rechne(f("D-BA"), { ...e, sprit: 0 }).sicherMin, 0);
});
test("Eckpunkte des Bereichs gelten als innerhalb", () => {
  for (const a of FLOTTE) for (const [x, kg] of a.bereich) assert.equal(WB.punkt(a, kg, x * kg).lage, "ok", `${a.id} ${x}/${kg}`);
});
test("Kraftstoffbedarf und sichere Flugzeit", () => {
  const r = WB.rechne(f("D-BA"), { reise: 120, rollen: 3, steig: 10, anflug: 10, ausweich: 30, reserve: 30, sprit: 92 });
  nah(r.mindest, 46 + 3 + 5 + 3.8333 + 11.5 + 11.5); nah(r.sicherMin, 140 + (92 - 80.8333) / 23 * 60); nah(r.summeMin, 200); nah(r.verbrauch, 57.8333);
});
