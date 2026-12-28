// Button & Broom — Championship Curling (make.fun entry program, Node 22).
//
// The playable game is the static site in game/ (index.html, canvas 2D,
// procedural WebAudio, no network requests, keyboard + mouse). This program
// hands the entry in: it copies game/ and screenshots/ beside this file to
// the output directory and writes dossier.json — the summary the judge reads
// (screenshots + an outline of the source) — using the vendored make.fun
// library in vendor/makefun-game.ts, copied from the competition kit unchanged.
//
// Local run (outside the grader container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Then open game/index.html in desktop Chrome to play.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Caps the scorer enforces: at most 4 screenshots of 256 KiB each, a bounded
// game tree, and a dossier text budget. Refusals are reported, never hidden.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('Button & Broom: game/ + screenshots/ copied, dossier.json written to ' + out);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('Dossier refused: ' + err.message);
  process.exitCode = 1;
}
