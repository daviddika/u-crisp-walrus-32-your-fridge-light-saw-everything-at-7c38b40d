// The fridge light keeps its testimony in entry.txt, right beside
// this file. All this program does is switch that testimony on in
// the room the grader provides: /output, or $MAKEFUN_OUTPUT_DIR
// when that variable is set. Before it speaks, it checks the house
// rules for this bounty — the line must be non-blank, exactly one
// line, and no more than 160 characters, chicken wing, excuse,
// breakfast blame and all. Node.js 22 standard library only, no
// network, no clock and nothing random, so the witness tells the
// same story byte for byte on every run, cold shelf and all.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT = 160;
const here = dirname(fileURLToPath(import.meta.url));
const testimony = readFileSync(join(here, "entry.txt"), "utf8").trim();

function stayDark(reason: string): never {
  console.error(`the fridge light refuses to testify: ${reason}`);
  process.exit(1);
}

if (!testimony) stayDark("the shelf is empty");
if (testimony.includes("\n") || testimony.includes("\r")) {
  stayDark("a one-line confession arrived as several lines");
}
if ([...testimony].length > LIMIT) {
  stayDark(`${[...testimony].length} characters, over the ${LIMIT} limit`);
}

const shelf = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(shelf, { recursive: true });
writeFileSync(join(shelf, "entry.txt"), testimony, "utf8");
console.log(`testified ${[...testimony].length} characters to ${shelf}`);
