// Rechenlogik ohne Oberfläche. Eingaben in kg, Litern und Minuten.
(function (g) {
  const EPS = 1e-6;

  // Erlaubter x-Bereich (Moment oder Hebelarm) bei einer Masse, sonst null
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
    const arm = moment / kg, x = f.achse === "arm" ? arm : moment, gr = grenzen(f, kg);
    let lage = "ok";
    if (kg > f.mtow + EPS) lage = "schwer";
    else if (!gr) lage = "leicht";
    else if (x < gr[0] - EPS) lage = "vorn";
    else if (x > gr[1] + EPS) lage = "hinten";
    const armGrenzen = gr && (f.achse === "arm" ? gr : gr.map(v => v / kg));
    return { kg, moment, arm, x, lage, armGrenzen };
  }

  function rechne(f, e) {
    const a = f.arme, n = k => e[k] || 0;
    const posten = [["vorn", n("pilot") + n("copilot")], ["hinten", n("hinten")], ["bag1", n("bag1")], ["bag2", n("bag2")]]
      .filter(([k]) => a[k] !== undefined);
    const zuladung = posten.reduce((s, [, kg]) => s + kg, 0);
    const kg0 = f.leer + zuladung;
    const m0 = f.moment + posten.reduce((s, [k, kg]) => s + kg * a[k], 0);
    const mitSprit = l => punkt(f, kg0 + l * f.dichte, m0 + l * f.dichte * a.sprit);

    const bedarf = {
      reise: f.reise * n("reise") / 60, rollen: n("rollen"), steig: f.steig * n("steig") / 60,
      anflug: f.reise * n("anflug") / 60, ausweich: f.reise * n("ausweich") / 60, reserve: f.reise * n("reserve") / 60
    };
    const mindest = Object.values(bedarf).reduce((s, v) => s + v, 0);
    const verbrauch = bedarf.reise + bedarf.rollen + bedarf.steig + bedarf.anflug;
    const sprit = n("sprit");
    return {
      zuladung, bedarf, mindest, verbrauch,
      start: mitSprit(sprit), landung: mitSprit(Math.max(0, sprit - verbrauch)), ohne: mitSprit(0),
      frei: f.mtow - kg0 - sprit * f.dichte,
      extra: sprit - mindest,
      vorratMin: sprit / f.reise * 60,
      sicherMin: Math.max(0, sprit / f.reise * 60 - 30),
      spritMax: Math.max(0, Math.min(f.tank, (f.mtow - kg0) / f.dichte)),
      kg0
    };
  }
  g.WB = { rechne, punkt, grenzen };
})(globalThis);
