# Weight & Balance Motorflugzeuge

Beladung, Schwerpunkt und Kraftstoffplanung für D-BA, D-HA, D-WT, D-TR, D-FF und D-QA.
Grundlage sind Flughandbücher und Wägeberichte. Kennzeichen sind auf die letzten zwei Buchstaben gekürzt.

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

## Datenquellen

Grenzen, Hebelarme und Wägungen stammen aus den Flughandbüchern und Wägeberichten. Verbrauchswerte stammen außer bei D-QA aus der früheren Excel-Tabelle.

| Flugzeug | Gegenüber der Excel-Tabelle geändert |
|---|---|
| D-BA, D-HA | Schwerpunktgrenzen genauer (vorn 0,787 bis 0,829 m, hinten 0,927 m), Gepäckbereich 2 und Gepäckgrenzen ergänzt |
| D-WT | Schwerpunktbereich ersetzt, Mindestfluggewicht 405 kg, Gepäck vorn, Sitz- und Gepäckgrenzen ergänzt |
| D-TR | Schwerpunktgrenzen und Haupttank 110 l laut Handbuch, Gepäck max. 60 kg (aus dem Beladungsdiagramm abgelesen), Moment der hinteren Passagiere zählt voll |
| D-FF | Wägung 2017 statt 2012, Bereich unter 816 kg ergänzt, Prüfung mit eingefahrenem Fahrwerk |
| D-QA | Werte aus dem Diesel-Anhang (TAE 125-02-114): ausfliegbar 168,8 l statt 182 l, Dichte 0,84 kg/l, Verbrauch 22,1 und 33,6 l/h, Gepäckgrenzen. Schwerpunktgrenzen aus dem Flughandbuch |

## Noch offen

- **D-QA:** Abfluggewicht 1111 kg gilt ohne Umrüstsatz MK172-72-01, mit ihm wären es 1157 kg. Das Leermoment stammt aus der Wägung von 2014, im Diesel-Anhang ist nur das Leergewicht (802 kg) eingetragen.
- **D-TR:** Die Wägung von 2014 stammt aus der Excel-Tabelle, der Bericht liegt nicht vor.
- **D-HA:** Der Wägebericht nennt 13,24 l nicht ausfliegbaren Kraftstoff, das Handbuch 6 l.
- **Anlassen und Rollen:** bei D-WT, D-TR und D-FF geschätzt.
