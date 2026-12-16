// Spot the Difference — make.fun entry hand-in (Node 22+, no network).
//
// The game itself is game/index.html: one static file, all art inline SVG,
// playable offline in a desktop browser. This program hands it in the way
// the bounty asks: it copies game/ and screenshots/ to /output (or to
// $MAKEFUN_OUTPUT_DIR outside the grader), verifies every copied byte
// against its source with SHA-256, and writes /output/dossier.json with
// buildDossier from the vendored make.fun library — the summary the AI
// judge reads beside the screenshots.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Run it twice: both runs write identical bytes.

import { createHash } from "node:crypto";
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const root: string = dirname(fileURLToPath(import.meta.url));
const out: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The scorer's caps, as the kit's starter states them: dossier text at most
// 160 KiB, at most 4 screenshots of at most 256 KiB each, game/ at most
// 993 entries and 48 MiB with paths of at most 1000 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function sha256(path: string): string {
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name: string) => {
    const path: string = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

// Copy one tree (game/ or screenshots/) into the output and prove the copy
// is byte-for-byte the source, so the judge sees exactly this game.
function handIn(tree: string): number {
  const src: string = join(root, tree);
  if (!existsSync(src)) {
    console.error(`${tree}/ is missing — nothing to hand in.`);
    process.exit(1);
  }
  cpSync(src, join(out, tree), { recursive: true, force: true });
  let files: number = 0;
  for (const file of walk(src)) {
    const rel: string = relative(src, file);
    const dest: string = join(out, tree, rel);
    if (!existsSync(dest) || sha256(file) !== sha256(dest)) {
      console.error(`copy verification failed for ${tree}/${rel}`);
      process.exit(1);
    }
    files++;
    console.log(
      `${tree}/${rel}  ${statSync(dest).size} bytes  sha256:${sha256(dest).slice(0, 16)}…`,
    );
  }
  return files;
}

mkdirSync(out, { recursive: true });
const gameFiles: number = handIn("game");
const shotFiles: number = handIn("screenshots");

const dossier: string = buildDossier(out, caps);
writeFileSync(join(out, "dossier.json"), dossier);
console.log(
  `Done: ${gameFiles} game file(s), ${shotFiles} screenshot(s), ` +
    `dossier.json ${Buffer.byteLength(dossier)} bytes written to ${out}. ` +
    `Open game/index.html in a browser to play — fully offline.`,
);
