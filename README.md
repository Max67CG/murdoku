# Murdoku

Gruselig-verspielte Krimi-Logikrätsel als kostenlose Web-App fürs iPad.

**Spielen:** https://max67cg.github.io/murdoku/
Auf dem iPad in Safari öffnen → Teilen → „Zum Home-Bildschirm“. Danach startet die App wie eine normale App und funktioniert auch offline.

## Regeln
- In jeder Reihe und Spalte steht genau eine Person.
- Gelbe Möbel sind begehbar, gestreifte Felder blockiert.
- Der Täter ist die einzige Person, die allein mit dem Opfer in einem Raum war.

## Inhalt
- 4 × 500 Fälle (Leicht 4×4–5×5, Mittel 6×6, Schwer 7×7, Experte 8×8–9×9) plus Fall des Tages.
- Jeder Fall ist per Löser geprüft: genau eine Lösung, ohne Raten lösbar.
- Nutzer (Leni, Sonja, Lilli, Lucy + eigene), Fortschritt bleibt lokal auf dem Gerät.

## Neue Fälle erzeugen
```
node tools/generate.mjs 500          # alle Stufen
node tools/generate.mjs 800 experte  # nur eine Stufe, mehr Fälle
```
Der Generator ist deterministisch: Mehr Fälle hängen neue hinten an, bestehende Nummern bleiben gleich.
Nach dem Erzeugen in `sw.js` die Cache-Version (`murdoku-vN`) hochzählen.
