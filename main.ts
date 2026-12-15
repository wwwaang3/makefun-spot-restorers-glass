// Entrypoint for The Restorer's Glass submission (Node 22+, standard library only).
// Copies static game/ and screenshots/ into MAKEFUN_OUTPUT_DIR (or /output) and builds dossier.json.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyAssetTree(source: string, destination: string): void {
  mkdirSync(destination, { recursive: true });
  cpSync(source, destination, { recursive: true, force: true });
}

copyAssetTree(join(repoRoot, 'game'), join(outputDir, 'game'));
const shotsSource = join(repoRoot, 'screenshots');
if (existsSync(shotsSource)) {
  copyAssetTree(shotsSource, join(outputDir, 'screenshots'));
} else {
  mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
}

try {
  const dossierBytes = buildDossier(outputDir, CAPS);
  writeFileSync(join(outputDir, 'dossier.json'), dossierBytes);
} catch (error) {
  if (error instanceof DossierError) {
    console.error(`Dossier build refused (${error.limit ?? 'rule'}): ${error.message}`);
    process.exitCode = 1;
  } else {
    throw error;
  }
}
