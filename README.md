# Weight & Balance Motorflugzeuge

Beladung, Schwerpunkt und Kraftstoffplanung für D-BA, D-HA, D-WT, D-TR, D-FF und D-QA.
Grundlage ist eine Excel-Tabelle. Kennzeichen sind auf die letzten zwei Buchstaben gekürzt.

**Verbindlich sind allein Flughandbuch und aktueller Wägebericht.**

## Starten

https://g78v7z9zwm-netizen.github.io/weight-balance-motorflugzeuge/ aufrufen oder `index.html` im Browser öffnen. Kein Build nötig.

## Dateien

| Datei | Inhalt |
|---|---|
| `flotte.js` | Flugzeugdaten. Nach einer neuen Wägung hier `leer`, `moment` und `waegung` ändern |
| `rechnung.js` | Rechenlogik |
| `index.html` | Oberfläche |
| `test/` | Tests, Aufruf: `node --test test/*.mjs` |

## Abweichungen von der Excel-Tabelle

- **D-TR:** Die Tabelle teilt das Moment der hinteren Passagiere (Zelle E10) durch 1000. Dadurch fehlt es fast ganz im Schwerpunkt. Hier zählt es voll.
- **Wägedatum:** Bei D-BA, D-HA und D-WT steht "Wägebericht 15.04.2013" neben einem jüngeren Datum in Zelle B6. Verwendet wird das jüngere.
- **Zusätzlich geprüft:** Landung und Zustand ohne Kraftstoff.
- Das ausgeblendete Blatt der Tabelle ist nicht übernommen.
