import test from "node:test";
import assert from "node:assert/strict";
import "../flotte.js";
import "../rechnung.js";
const f = id => FLOTTE.find(x => x.id === id);
const nah = (a, b, d = 0.01) => assert.ok(Math.abs(a - b) < d, `${a} statt ${b}`);

test("Leere Flugzeuge entsprechen der Tabelle", () => {
  for (const [id, kg, m] of [["D-BA", 545.8, 437.914], ["D-HA", 555, 439], ["D-WT", 356.8, 941.22],
    ["D-TR", 660.2, 246.9148], ["D-FF", 774, 1658.682], ["D-QA", 802.4, 832.0888]]) {
    const r = WB.rechne(f(id), {}); nah(r.start.kg, kg); nah(r.start.moment, m);
  }
});
test("D-FF mit 100 kg vorn: Moment wie in der Tabelle (1863,182)", () => {
  const r = WB.rechne(f("D-FF"), { pilot: 100 }); nah(r.start.kg, 874); nah(r.start.moment, 1863.182);
});
test("D-TR: hintere Passagiere zählen voll (Tabelle teilt durch 1000)", () => {
  const r = WB.rechne(f("D-TR"), { pilot: 80, hinten: 100 }); nah(r.start.moment, 246.9148 + 32.8 + 119);
});
test("Diesel mit 0,82 kg/l", () => nah(WB.rechne(f("D-QA"), { sprit: 100 }).start.kg, 884.4));
test("Überladung und Schwerpunktlage", () => {
  assert.equal(WB.rechne(f("D-BA"), { pilot: 90, copilot: 90, sprit: 93 }).start.lage, "schwer");
  assert.equal(WB.rechne(f("D-BA"), { pilot: 80, sprit: 60 }).start.lage, "ok");
  assert.equal(WB.rechne(f("D-QA"), { pilot: 60, bag2: 150 }).start.lage, "hinten");
  assert.equal(WB.rechne(f("D-FF"), { }).start.lage, "leicht");
  assert.equal(WB.rechne(f("D-QA"), { pilot: 170, sprit: 182 }).start.lage, "schwer");
});
test("Eckpunkte des Bereichs gelten als innerhalb", () => {
  for (const a of FLOTTE) for (const [x, kg] of a.bereich)
    assert.equal(WB.punkt(a, kg, a.achse === "arm" ? x * kg : x).lage, "ok", `${a.id} ${x}/${kg}`);
});
test("Kraftstoffbedarf und sichere Flugzeit", () => {
  const r = WB.rechne(f("D-BA"), { reise: 120, rollen: 3, steig: 10, anflug: 10, ausweich: 30, reserve: 30, sprit: 92 });
  nah(r.mindest, 46 + 3 + 5 + 3.8333 + 11.5 + 11.5); nah(r.sicherMin, 210); nah(r.verbrauch, 57.8333);
});
