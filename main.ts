// Double Booked — the hand-in program (Node 22, standard library only).
// The game is plain static files under game/ (game/index.html and its ES
// modules, no library, no network request). This program copies game/ and
// screenshots/ from beside this file to /output and writes
// /output/dossier.json, the summary the judge reads, with the vendored
// make.fun library. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve it locally with `node serve.ts`, then open http://localhost:8080.

import { cpSync, existsSync, lstatSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDossier,
  DOSSIER_MAX_IMAGES,
  DossierError,
  GAME_PATH_MAX_BYTES,
  INDEX_HTML_MAX_BYTES,
  type DossierCaps,
} from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps: only text_max_bytes shapes the bytes; the others
// refuse an entry the scorer would refuse (more than 4 screenshots or one
// over 256 KiB; more than 993 files in game/ or 48 MiB of game files in all,
// or a path under game/ over 1000 bytes).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  // buildDossier stops at its first refusal; print every one, each path
  // with the cap it is over, and exit 1. A local run (above) is where you
  // read this before you submit.
  console.error(refusalReport(out, 'game', caps, err));
  process.exitCode = 1;
}

// ---- dossier refusals: every reason buildDossier would refuse, one line each ----

/** Walk a directory tree, collecting plain files and their sizes. */
function walkTree(dir: string): { files: { path: string; bytes: number }[]; entries: number; bad: string[] } {
  const files: { path: string; bytes: number }[] = [];
  const bad: string[] = [];
  let entries = 0;
  const stack: string[] = [''];
  while (stack.length > 0) {
    const rel = stack.pop()!;
    const abs = rel === '' ? dir : join(dir, rel);
    let listing;
    try {
      listing = readdirSync(abs, { withFileTypes: true });
    } catch {
      bad.push(`${rel === '' ? dir : rel} cannot be read`);
      continue;
    }
    for (const entry of listing) {
      const path = rel === '' ? entry.name : `${rel}/${entry.name}`;
      entries++;
      const st = lstatSync(join(dir, path));
      if (st.isDirectory()) stack.push(path);
      else if (st.isFile()) files.push({ path, bytes: st.size });
      else bad.push(`${path} is a symbolic link or special file`);
    }
  }
  return { files, entries, bad };
}

/** All the refusals buildDossier would make of the output dir, as lines. */
function refusalReport(dir: string, root: string, caps: DossierCaps, err: Error): string {
  const found: string[] = [];
  const gameDir = join(dir, root);
  const shotDir = join(dir, 'screenshots');
  const game = walkTree(gameDir);
  const shots = existsSync(shotDir) ? walkTree(shotDir) : { files: [], entries: 0, bad: [] };
  const index = game.files.find((file) => file.path === 'index.html');
  if (!index) found.push('dossier: game/index.html is missing');
  else if (index.bytes > INDEX_HTML_MAX_BYTES) {
    found.push(`dossier cap: game/index.html is ${index.bytes} bytes, over ${INDEX_HTML_MAX_BYTES}`);
  }
  if (game.entries > caps.game_max_files) {
    found.push(`dossier cap: game/ holds ${game.entries} entries, over ${caps.game_max_files}`);
  }
  const gameBytes = game.files.reduce((sum, file) => sum + file.bytes, 0);
  if (gameBytes > caps.game_max_bytes) {
    found.push(`dossier cap: game/ holds ${gameBytes} bytes, over ${caps.game_max_bytes}`);
  }
  for (const file of game.files) {
    if (Buffer.byteLength(file.path, 'utf8') > GAME_PATH_MAX_BYTES) {
      found.push(`dossier cap: game/${file.path} is over ${GAME_PATH_MAX_BYTES} path bytes`);
    }
  }
  if (shots.files.length > DOSSIER_MAX_IMAGES) {
    found.push(`dossier cap: screenshots/ holds ${shots.files.length} images, over ${DOSSIER_MAX_IMAGES}`);
  }
  for (const file of shots.files) {
    if (file.bytes > caps.screenshots.max_bytes) {
      found.push(`dossier cap: screenshots/${file.path} is ${file.bytes} bytes, over ${caps.screenshots.max_bytes}`);
    }
  }
  for (const bad of [...game.bad, ...shots.bad]) found.push(`dossier: ${bad}`);
  found.push(`dossier: ${err.message}`);
  return found.join('\n');
}
