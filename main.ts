// Ashen Banner Tactics — hand-in program.
//
// Copies the static game and its screenshots into the output
// directory (MAKEFUN_OUTPUT_DIR locally, /output when graded),
// then writes dossier.json with the kit's buildDossier so the
// judge sees exactly the files that were handed in.

import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// The caps this bounty grades with: dossier text, screenshot
// count/size, and the game tree's file and byte budgets.
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};

function copyTree(name: string): void {
  cpSync(join(repoRoot, name), join(outputDir, name), {
    recursive: true,
    dereference: false,
  });
}

function main(): void {
  mkdirSync(outputDir, { recursive: true });
  copyTree("game");
  copyTree("screenshots");
  const dossier = buildDossier(outputDir, CAPS);
  writeFileSync(join(outputDir, "dossier.json"), dossier);
  console.log("Ashen Banner Tactics handed in to " + outputDir);
}

main();
