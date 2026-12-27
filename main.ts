import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
const INPUT = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUTPUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
    writeFileSync(join(OUTPUT, name.slice(0, -2) + 'out'), readFileSync(join(INPUT, name)).map((b) => b^32*(((b|32)-97>>>0)<26)));
}