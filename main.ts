import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';
const INPUT = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  writeFileSync(join(out, name.slice(0, -2) + 'out'), readFileSync(path, 'utf8').split('\n').slice(1).join('\n').replace(/(.)\1*/g, (a, b) => a.length + b));
}
