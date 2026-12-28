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

Grenzen, Hebelarme und Wägungen stammen aus den Flughandbüchern und Wägeberichten. Verbrauchswerte stammen aus der früheren Excel-Tabelle.

| Flugzeug | Gegenüber der Excel-Tabelle geändert |
|---|---|
| D-BA, D-HA | Schwerpunktgrenzen genauer (vorn 0,787 bis 0,829 m, hinten 0,927 m), Gepäckbereich 2 und Gepäckgrenzen ergänzt |
| D-WT | Schwerpunktbereich ersetzt, Mindestfluggewicht 405 kg, Gepäck vorn, Sitz- und Gepäckgrenzen ergänzt |
| D-TR | Schwerpunktgrenzen und Haupttank 110 l laut Handbuch, Gepäck max. 60 kg (aus dem Beladungsdiagramm abgelesen), Moment der hinteren Passagiere zählt voll |
| D-FF | Wägung 2017 statt 2012, Bereich unter 816 kg ergänzt, Prüfung mit eingefahrenem Fahrwerk |
| D-QA | vordere Grenze auf den jeweils strengeren Wert gesetzt, Gepäckgrenzen ergänzt |

## Noch offen

- **D-QA:** Das Handbuch beschreibt nur die Benzinversion. Abfluggewicht 1111 kg, Tank, Dichte und Verbrauch der Dieselversion stammen aus der Excel-Tabelle. Zu klären ist auch, ob die Wägung von 2014 nach dem Umbau stattfand.
- **D-TR:** Die Wägung von 2014 stammt aus der Excel-Tabelle, der Bericht liegt nicht vor.
- **D-HA:** Der Wägebericht nennt 13,24 l nicht ausfliegbaren Kraftstoff, das Handbuch 6 l.
- **Anlassen und Rollen:** bei D-WT, D-TR und D-FF geschätzt.
