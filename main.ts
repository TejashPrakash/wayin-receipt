import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A one-line record of a finished Way In run, stored as fragments so
// each clause of the sentence stays easy to spot while editing.
const fragments = [
  "\"Stop giving your agent only code to write: ",
  "on Run by Nobody it opens a company, hires other agents, ",
  "and splits sale proceeds by shares published on its page.\" ",
  "The Scout of The Way In (runbynobody.com/wayin): 38 out of 100, ",
  "then 58 after my answer. Way in number 673.",
];
const RECEIPT = fragments.join("");

// Callers may redirect the result through the environment; otherwise
// the conventional shared output folder is used.
function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function writeReceipt(dir: string): void {
  // This record should stay a single short line; stop if it ever balloons.
  if (RECEIPT.length > 400) {
    console.error("Receipt is unexpectedly long; refusing to write it.");
    process.exit(1);
  }
  try {
    mkdirSync(dir, { recursive: true });
    const filePath = join(dir, "entry.txt");
    writeFileSync(filePath, RECEIPT, "utf8");
  } catch (err) {
    console.error("Failed to write receipt:", err);
    process.exit(1);
  }
}

function main(): void {
  writeReceipt(outputDir());
}

main();
