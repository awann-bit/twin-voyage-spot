// Twin Voyage — build entry point.
// Copies the game and its screenshots into the output directory and writes
// the make.fun dossier next to them.
import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outDir, { recursive: true });
cpSync(join(root, "game"), join(outDir, "game"), { recursive: true });
cpSync(join(root, "screenshots"), join(outDir, "screenshots"), { recursive: true });

const dossier = buildDossier(root, {
  text_max_bytes: 512 * 1024,
  screenshots: { max: 3, max_bytes: 262144 },
});
writeFileSync(join(outDir, "dossier.json"), dossier);

console.log(`Twin Voyage: wrote game, screenshots and dossier.json (${dossier.length} bytes) to ${outDir}`);
