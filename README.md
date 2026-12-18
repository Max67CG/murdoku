# Murdoku

Gruselig-verspielte Krimi-Logikrätsel als kostenlose Web-App fürs iPad.

**Spielen:** https://max67cg.github.io/murdoku/
Auf dem iPad in Safari öffnen → Teilen → „Zum Home-Bildschirm“. Danach startet die App wie eine normale App und funktioniert auch offline.

## Regeln
- In jeder Reihe und Spalte steht genau eine Person.
- Gelbe Möbel sind begehbar, gestreifte Felder blockiert.
- Der Täter ist die einzige Person, die allein mit dem Opfer in einem Raum war.

## Inhalt
- 4 × 500 Fälle (Leicht 5×5–6×6, Mittel 6×6–7×7, Schwer 7×7–8×8, Experte 8×8–9×9), höchstens 2 Hinweise pro Person, das Opfer hat keinen plus Fall des Tages.
- Jeder Fall ist per Löser geprüft: genau eine Lösung, ohne Raten lösbar.
- Nutzer (Leni, Sonja, Lilli, Lucy + eigene), Fortschritt bleibt lokal auf dem Gerät.

## Neue Fälle erzeugen
```
node tools/generate.mjs experte 100 9999 /tmp/neu.json   # Stufe, Anzahl, Seed, Datei
```
Alles neu erzeugen: `sh tools/build-all.sh`. Der Generator ist deterministisch (fester Seed).
Nach dem Erzeugen in `sw.js` die Cache-Version (`murdoku-vN`) hochzählen.
