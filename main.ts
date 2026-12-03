import { setFlagsFromString } from 'node:v8';
setFlagsFromString('--no-opt --no-lazy --no-incremental-marking --max-semi-space-size=64');
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const inDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const input = inDir + '/' + readdirSync(inDir)[0];
const id = input.split('/').pop().replace(/\.in$/, '');
const buf = readFileSync(input);
const text = buf.toString('latin1');
const lines = text.split('\n');
const counts = new Map();
for (const line of lines) {
  if (line.length === 0) continue;
  counts.set(line, (counts.get(line) ?? 0) + 1);
}
const entries = [...counts.entries()];
const cmp = (a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0);
const k = Math.min(10, entries.length);
for (let i = 0; i < k; i++) {
  let best = i;
  for (let j = i + 1; j < entries.length; j++) if (cmp(entries[j], entries[best]) < 0) best = j;
  const t = entries[i]; entries[i] = entries[best]; entries[best] = t;
}
const top = entries.slice(0, k);
const out = top.map(([line, count]) => count + ' ' + line).join('\n');
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/' + id + '.out', Buffer.from(out.length ? out + '\n' : '', 'latin1'));
