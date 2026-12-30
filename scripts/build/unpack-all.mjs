import { execFileSync } from "node:child_process";
import { PACKS } from "./packs.config.mjs";

/**
 * Packar upp alla kompendier från packs/<namn> (LevelDB) till packs/<namn>/_source/*.json.
 * Kräver `npx fvtt configure set dataPath <sökväg>` + `npx fvtt package workon
 * de-brutna-sigillens-kronika --type Module` körda en gång per maskin.
 *
 * VIKTIGT: kör aldrig detta medan Foundry-servern är igång och har modulen öppen.
 */
for (const { name, type } of PACKS) {
  console.log(`\n--- Packar upp ${name} (${type}) ---`);
  execFileSync("npx", ["fvtt", "package", "unpack", name, "-t", type, "-v"], { stdio: "inherit", shell: true });
}
