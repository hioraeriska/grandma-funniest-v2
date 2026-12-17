import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Grandma Rosa put my ex on speaker at bingo; 43 women heard everything. She keeps score.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
