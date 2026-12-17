// Writes the entered Node program (main.mjs) to /output/entry.txt.
// The program: one read, one pass, a Set of whole lines — header kept
// once unchanged, first occurrence of each data row kept in order.
import { mkdirSync, writeFileSync } from "node:fs";

const program = `// main.mjs — fast CSV dedupe: header once, first occurrence kept.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

// Input/output paths from argv, else the case file in /input.
const inp = process.argv[2] ??
  '/input/' + readdirSync('/input').find((f) => f.endsWith('.in'));
const out = process.argv[3] ??
  inp.replace(/^\\/input\\//, '/output/').replace(/\\.in$/, '.out');

const lines = readFileSync(inp, 'utf8').split('\\n');
if (lines.at(-1) === '') lines.pop(); // ignore one trailing empty line

const seen = new Set();
const stripCR = (s) => (s.endsWith('\\r') ? s.slice(0, -1) : s);
const kept = lines.length ? [stripCR(lines[0])] : [];
for (let i = 1; i < lines.length; i++) {
  const row = stripCR(lines[i]); // whole-line comparison, CRLF-safe
  if (!seen.has(row)) { seen.add(row); kept.push(row); }
}
writeFileSync(out, kept.length ? kept.join('\\n') + '\\n' : '');
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program);
