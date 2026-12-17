import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// 43,200 is the number of minutes in a 30-day month: one monthly job,
// accidentally run every minute, becomes a very committed relationship.
const entry =
  "Monthly sounded lonely, so I used * * * * * — 43,200 check-ins later you still haven't said stop, so technically we're dating.";

if (entry.length < 1 || entry.length > 140 || entry.includes("\n") || entry.trim() === "") {
  throw new Error(`Invalid entry: ${entry.length} characters`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`${entry.length} characters`);
console.log(entry);
