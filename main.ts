// Twinlight Atelier hand-in (Node 22, standard library only).
// Stages the playable game and its screenshots into the output
// folder, then asks the vendored make.fun library to describe
// them as the dossier the judge will read.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const root = dirname(fileURLToPath(import.meta.url));
const target = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(target, { recursive: true });
cpSync(join(root, 'game'), join(target, 'game'), { recursive: true });

const shotsFrom = join(root, 'screenshots');
if (existsSync(shotsFrom)) {
  cpSync(shotsFrom, join(target, 'screenshots'), { recursive: true });
} else {
  mkdirSync(join(target, 'screenshots'), { recursive: true });
}

// Mirror the gate's caps locally so a bad bundle fails here first:
// four screenshots of 256 KiB, 993 game entries, 48 MiB of game
// files, and dossier text capped at 160 KiB.
const limits: DossierCaps = {
  text_max_bytes: 160 * 1024,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(target, limits);
  writeFileSync(join(target, 'dossier.json'), dossier);
  console.log('Twinlight dossier ready in', target);
} catch (problem) {
  console.error('Twinlight hand-in failed:', problem);
  process.exitCode = 1;
}
