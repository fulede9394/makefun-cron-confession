// Cron confession: the schedule had five stars, and enthusiasm did the rest.
// The postmortem is scheduled monthly. It has already run 900 times.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confessionParts = [
  "In my defense, * * * * * looked like five little stars of encouragement,",
  "so I ran the monthly report 43,200 times.",
];

function assembleConfession(parts: string[]): string {
  const line = parts.join(" ");
  if (line.length > 140) throw new Error(`confession too long: ${line.length}`);
  return line;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), assembleConfession(confessionParts) + "\n", "utf8");
