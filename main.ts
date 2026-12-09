import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entry =
  "ETH loses today's $1,407 low tomorrow, then breaks $1,400 and flushes leveraged longs to $1,350, the measured move of the $1,464-$1,407 range and a 5.6% drop from $1,430. Invalid on a 1-hour close above $1,465.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
