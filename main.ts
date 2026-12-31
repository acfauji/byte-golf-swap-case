// returns plain values, so each can be tested on its own.

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : [])
    writeFileSync(resolve(join(INPUT, name)).split('in').join('out'),readFileSync(join(INPUT, name)).map((line) => line^32/(26>(line-321&222))));