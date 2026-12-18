// Fügt Teil-Dateien zusammen: node tools/merge.mjs ziel.json teil1.json teil2.json ...
import { readFileSync, writeFileSync } from 'node:fs';
const [, , out, ...parts] = process.argv;
const all = parts.flatMap((p) => JSON.parse(readFileSync(p, 'utf8')));
writeFileSync(out, JSON.stringify(all));
console.log(out, all.length);
