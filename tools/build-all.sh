#!/bin/sh
# Erzeugt alle Fälle parallel in Teilen (Seeds fest, damit das Ergebnis reproduzierbar ist)
set -e
cd "$(dirname "$0")/.."
mkdir -p /tmp/murdoku-parts
P=/tmp/murdoku-parts
run() { node tools/generate.mjs "$1" "$2" "$3" "$P/$4.json"; }
# Teile: Stufe Anzahl Seed Name
{
  run leicht 500 1001 leicht
  run leicht 53 1778 daily-leicht
  run mittel 500 2002 mittel
  run mittel 105 2779 daily-mittel
} &
for k in 1 2; do run schwer 250 $((3003 + k * 7919)) schwer-$k & done
for k in 1 2 3 4 5 6; do run experte 84 $((4004 + k * 7919)) experte-$k & done
wait
run schwer 105 3780 daily-schwer & run experte 105 4781 daily-experte & wait
for f in leicht daily-leicht mittel daily-mittel daily-schwer daily-experte; do cp $P/$f.json data/$f.json; done
node tools/merge.mjs data/schwer.json $P/schwer-1.json $P/schwer-2.json
node tools/merge.mjs data/experte.json $P/experte-1.json $P/experte-2.json $P/experte-3.json $P/experte-4.json $P/experte-5.json $P/experte-6.json
