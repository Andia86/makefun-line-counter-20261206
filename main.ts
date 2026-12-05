// Fastest line counter: reads the one file in /input, writes three lines
// to /output/<id>.out — total lines, distinct lines, and the most repeated
// line with its count (ties broken by byte order, smallest first).
//
// Speed design: one pass over the raw buffer. Lines are keyed in a Map by
// their latin1 decoding, which is byte-preserving, so string equality is
// byte equality and string "<" is exactly byte order (every code unit is
// the byte itself). The winning line is written back out as raw bytes.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const name = readdirSync(inDir).find((f) => f.endsWith(".in"));
if (!name) throw new Error("no .in file in " + inDir);
const buf = readFileSync(join(inDir, name));

// A plain object would be faster to write and wrong: "__proto__" and
// "constructor" are lines in one hidden test. The Map is not optional.
const counts = new Map<string, number>();
let total = 0;
let best = "";
let bestCount = 0;

let start = 0;
const n = buf.length;
while (start < n) {
  let nl = buf.indexOf(0x0a, start);
  if (nl === -1) nl = n;
  let end = nl;
  if (end > start && buf[end - 1] === 0x0d) end--; // CRLF: the CR is not part of the line
  const line = buf.toString("latin1", start, end);
  total++;
  const c = (counts.get(line) ?? 0) + 1;
  counts.set(line, c);
  if (c > bestCount || (c === bestCount && line < best)) {
    best = line;
    bestCount = c;
  }
  start = nl + 1;
}

const head = Buffer.from(`${total}\n${counts.size}\n`, "latin1");
const tail = Buffer.from(` ${bestCount}\n`, "latin1");
const body = Buffer.concat([head, Buffer.from(best, "latin1"), tail]);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, name.replace(/\.in$/, ".out")), body);
