// Rechenlogik ohne Oberfläche. Eingaben in kg, Litern und Minuten.
(function (g) {
  const EPS = 1e-6;

  // Erlaubte Hebelarme [vorn, hinten] bei einer Masse, sonst null
  function grenzen(f, kg) {
    const xs = [], p = f.bereich;
    p.forEach(([x1, y1], i) => {
      const [x2, y2] = p[(i + 1) % p.length];
      if (kg < Math.min(y1, y2) - EPS || kg > Math.max(y1, y2) + EPS) return;
      if (Math.abs(y1 - y2) < EPS) xs.push(x1, x2);
      else xs.push(x1 + (kg - y1) / (y2 - y1) * (x2 - x1));
    });
    return xs.length ? [Math.min(...xs), Math.max(...xs)] : null;
  }

  // Lage eines Beladepunkts: ok | schwer | leicht | vorn | hinten
  function punkt(f, kg, moment) {
    const arm = moment / kg, gr = grenzen(f, kg);
    let lage = "ok";
    if (kg > f.mtow + EPS) lage = "schwer";
    else if (!gr) lage = "leicht";
    else if (arm < gr[0] - EPS) lage = "vorn";
    else if (arm > gr[1] + EPS) lage = "hinten";
    return { kg, moment, arm, x: arm, lage, armGrenzen: gr };
  }

  function rechne(f, e) {
    const a = f.arme, n = k => e[k] || 0;
    const posten = [["vorn", n("pilot") + n("copilot")], ["hinten", n("hinten")], ["bag1", n("bag1")], ["bag2", n("bag2")]]
      .filter(([k]) => a[k] !== undefined);
    const zuladung = posten.reduce((s, [, kg]) => s + kg, 0);
    const kg0 = f.leer + zuladung;
    const m0 = f.moment + posten.reduce((s, [k, kg]) => s + kg * a[k], 0);
    // Einziehfahrwerk: aus- und eingefahren prüfen, die ungünstigere Lage zählt
    const mitSprit = l => {
      const kg = kg0 + l * f.dichte, m = m0 + l * f.dichte * a.sprit, p = punkt(f, kg, m);
      return p.lage === "ok" && f.einzieh ? (q => q.lage === "ok" ? p : q)(punkt(f, kg, m + f.einzieh)) : p;
    };

    const bedarf = {
      reise: f.reise * n("reise") / 60, rollen: n("rollen"), steig: f.steig * n("steig") / 60,
      anflug: f.reise * n("anflug") / 60, ausweich: f.reise * n("ausweich") / 60, reserve: f.reise * n("reserve") / 60
    };
    const mindest = Object.values(bedarf).reduce((s, v) => s + v, 0);
    const verbrauch = bedarf.reise + bedarf.rollen + bedarf.steig + bedarf.anflug;
    const sprit = n("sprit"), geplant = n("reise") + n("steig") + n("anflug");
    return {
      zuladung, bedarf, mindest, verbrauch,
      start: mitSprit(sprit), landung: mitSprit(Math.max(0, sprit - verbrauch)), ohne: mitSprit(0),
      frei: f.mtow - kg0 - sprit * f.dichte,
      extra: sprit - mindest,
      // Sichere Flugzeit: geplante Zeit plus Extra im Reiseflug. Rollen, Ausweichflug und Reserve bleiben unangetastet.
      geplantMin: geplant, summeMin: geplant + n("ausweich") + n("reserve"),
      sicherMin: Math.max(0, geplant + (sprit - mindest) / f.reise * 60),
      spritMax: Math.max(0, Math.min(f.tank, (f.mtow - kg0) / f.dichte)),
      kg0
    };
  }
  g.WB = { rechne, punkt, grenzen };
})(globalThis);
