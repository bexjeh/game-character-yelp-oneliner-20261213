import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const respawnReviewLine =
  "★★☆☆☆ He has died to the same spike pit 47 times, still hoards 99 elixirs 'for later,' and left me AFK in a boss arena to make instant noodles. I am not a hero; I am a screensaver with trauma.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), respawnReviewLine + "\n", "utf8");
