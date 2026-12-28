// Flugzeugdaten aus Flughandbüchern und Wägeberichten, Stand 28.12.2026. Hier ändern, z. B. nach einer neuen Wägung.
// leer: Leergewicht kg, moment: Leermoment mkp, arme in m, tank in l, dichte in kg/l, reise und steig in l/h,
// rollen: Vorgabe Anlassen/Rollen in l, bereich: Eckpunkte [Hebelarm m, kg],
// max: Grenzen in kg (bag = bag1 + bag2, sitz = je Vordersitz), pilotMin in kg,
// einzieh: Momentenänderung beim Einfahren des Fahrwerks in mkp, unklar: Hinweis in der App
(function (g) {
  const C152 = {
    typ: "Cessna C152", mtow: 758, arme: { vorn: 0.99, sprit: 1.07, bag1: 1.63, bag2: 2.13 },
    max: { bag1: 54, bag2: 18, bag: 54 }, tank: 93, tankArt: "ausfliegbar", dichte: 0.72,
    reise: 23, steig: 30, rollen: 3,
    bereich: [[0.787, 500], [0.787, 612], [0.829, 758], [0.927, 758], [0.927, 500]]
  };
  g.FLOTTE = [
    { ...C152, id: "D-BA", waegung: "13.03.2017", leer: 545.8, moment: 437.914 },
    { ...C152, id: "D-HA", waegung: "02.06.2016", leer: 555, moment: 439 },
    { id: "D-WT", typ: "WT9 Dynamic LSA", waegung: "30.01.2020", leer: 356.8, moment: 941.22, mtow: 600,
      arme: { vorn: 3.13, sprit: 2.58, bag1: 3.795, bag2: 2.58 }, namen: { bag1: "Gepäck hinten", bag2: "Gepäck vorn" },
      max: { bag1: 40, bag2: 20, sitz: 120 }, pilotMin: 55, tank: 119, tankArt: "ausfliegbar", dichte: 0.72,
      reise: 17.5, steig: 21, rollen: 3, hinweis: "Reiseflug: 4000 ft, MAP 22,8, RPM 5000",
      bereich: [[2.704, 405], [2.704, 542.5], [2.748, 600], [2.824, 600], [2.824, 465.3], [2.81, 445], [2.713, 405]] },
    { id: "D-TR", typ: "Robin DR400/180", waegung: "11.03.2014", leer: 660.2, moment: 660.2 * 0.374, mtow: 1000,
      arme: { vorn: 0.41, hinten: 1.19, sprit: 1.12, bag1: 1.9 }, max: { bag1: 60 },
      tank: 110, tankArt: "Haupttank", dichte: 0.72, reise: 36, steig: 40, rollen: 5,
      hinweis: "Die letzten 10 l im Haupttank sind im Steigflug nicht nutzbar",
      unklar: "Die Wägung von 2014 liegt nicht als Beleg vor.",
      bereich: [[0.205, 550], [0.205, 750], [0.428, 1000], [0.564, 1000], [0.564, 550]] },
    { id: "D-FF", typ: "Piper PA28R-200", waegung: "2017", leer: 777.8, moment: 1669.662, mtow: 1199, einzieh: 9.44,
      arme: { vorn: 2.045, hinten: 3, sprit: 2.413, bag1: 3.627 }, max: { bag1: 90 },
      tank: 182, tankArt: "ausfliegbar", dichte: 0.72, reise: 35, steig: 45, rollen: 5,
      bereich: [[2.03, 700], [2.03, 816], [2.08, 1043], [2.22, 1199], [2.36, 1199], [2.36, 700]] },
    { id: "D-QA", typ: "Cessna C172R Diesel", waegung: "20.05.2014", leer: 802.4, moment: 802.4 * 1.037, mtow: 1111,
      arme: { vorn: 0.94, hinten: 1.854, sprit: 1.219, bag1: 2.413, bag2: 3.124 }, max: { bag1: 54, bag2: 23, bag: 54 },
      tank: 168.8, tankArt: "ausfliegbar", dichte: 0.84, reise: 22.1, steig: 33.6, rollen: 4,
      hinweis: "Reiseflug mit 70 % Leistung, Steigflug mit Vollgas",
      // Diesel-Anhang TAE 125-02-114. Grenzen: 35,0 in bis 1950 lb, linear bis 41,0 in bei 2550 lb, hier bei 1111 kg gekappt.
      // Achtung: Die kg-Skala in Abb. 6-7 und 6-8 des Handbuchs passt nicht zur lb-Skala.
      bereich: [[0.889, 630], [0.889, 884.5], [1.016, 1111], [1.201, 1111], [1.201, 630]] }
  ];
})(globalThis);
