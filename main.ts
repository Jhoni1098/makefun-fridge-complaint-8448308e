import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The complaint, from the fridge's side of the door.
const line =
  "You open me at 2 a.m. hoping new food spawned, sigh at the same eggs, and close me like I failed the audition.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
