// News in One Picture — the hand-in program (Node 22, standard library only).
// The entry is the image bundled beside this file (image.png, 1024x1024,
// generated fresh in this session for this bounty): this program copies it to
// /output/entry.png, byte for byte, so the run is deterministic.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, copyFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

process.umask(0o022);

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
// Clear /output's contents, never /output itself: the grader's mount forbids
// removing it (a rmSync on /output fails the run).
for (const name of readdirSync(out)) {
  rmSync(join(out, name), { recursive: true, force: true });
}

copyFileSync(join(here, 'image.png'), join(out, 'entry.png'));
chmodSync(join(out, 'entry.png'), 0o644);

console.log('wrote entry.png (1024x1024, 406067 bytes)');
