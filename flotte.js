// Flugzeugdaten aus der Excel-Tabelle. Hier ändern, z. B. nach einer neuen Wägung.
// leer: Leergewicht kg, moment: Leermoment mkp, arme in m, tank in l, dichte in kg/l,
// reise und steig in l/h, rollen: Vorgabe Anlassen/Rollen in l (C152 und C172R Diesel laut Handbuch,
// D-WT, D-TR und D-FF geschätzt), bereich: Eckpunkte [x, kg], achse: x ist "moment" (mkp) oder "arm" (m).
(function (g) {
  const C152 = [[388, 500], [480, 612], [627, 758], [705, 758], [465, 500]];
  g.FLOTTE = [
    { id: "D-BA", typ: "Cessna C152", waegung: "13.03.2017", leer: 545.8, moment: 437.914, mtow: 758,
      arme: { vorn: 0.99, sprit: 1.07, bag1: 1.63 }, tank: 93, tankArt: "ausfliegbar", dichte: 0.72,
      reise: 23, steig: 30, rollen: 3, achse: "moment", bereich: C152 },
    { id: "D-HA", typ: "Cessna C152", waegung: "02.06.2016", leer: 555, moment: 439, mtow: 758,
      arme: { vorn: 0.99, sprit: 1.07, bag1: 1.63 }, tank: 93, tankArt: "ausfliegbar", dichte: 0.72,
      reise: 23, steig: 30, rollen: 3, achse: "moment", bereich: C152 },
    { id: "D-WT", typ: "WT9", waegung: "30.01.2020", leer: 356.8, moment: 941.22, mtow: 600,
      arme: { vorn: 3.13, sprit: 2.58, bag1: 3.795 }, tank: 119, tankArt: "ausfliegbar", dichte: 0.72,
      reise: 17.5, steig: 21, rollen: 3, hinweis: "Reiseflug: 4000 ft, MAP 22,8, RPM 5000", achse: "moment",
      bereich: [[941.22, 356.8], [1250, 445], [1690, 600], [1650, 600], [1455, 540]] },
    { id: "D-TR", typ: "Robin DR400/180", waegung: "11.03.2014", leer: 660.2, moment: 660.2 * 0.374, mtow: 1000,
      arme: { vorn: 0.41, hinten: 1.19, sprit: 1.12, bag1: 1.9 }, tank: 115, tankArt: "maximal", dichte: 0.72,
      reise: 36, steig: 40, rollen: 5, achse: "moment",
      bereich: [[105, 550], [175, 750], [425, 1000], [565, 1000], [310, 550]] },
    { id: "D-FF", typ: "Piper PA28R-200", waegung: "23.02.2012", leer: 774, moment: 774 * 2.143, mtow: 1199,
      arme: { vorn: 2.045, hinten: 3, sprit: 2.41, bag1: 3.627 }, bagMax: 90, tank: 182, tankArt: "maximal", dichte: 0.72,
      reise: 35, steig: 45, rollen: 5, achse: "arm",
      bereich: [[2.03, 816], [2.08, 1043], [2.22, 1199], [2.36, 1199], [2.36, 816]] },
    { id: "D-QA", typ: "Cessna C172R Diesel", waegung: "20.05.2014", leer: 802.4, moment: 802.4 * 1.037, mtow: 1111,
      arme: { vorn: 0.94, hinten: 1.854, sprit: 1.219, bag1: 2.413, bag2: 3.124 }, tank: 182, tankArt: "maximal", dichte: 0.82,
      reise: 22, steig: 30, rollen: 4, achse: "arm",
      bereich: [[0.86, 630], [0.86, 830], [1.04, 1111], [1.2, 1111], [1.2, 630]] }
  ];
})(globalThis);
