import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Saturn, renamed Pawnshop: hocked its rings and never got them back.";

// Gate mirror: the entry must be UTF-8 text of 1 to 200 characters,
// not only white space, on a single line. Refuse to write anything else.
if (
  line.length < 1 ||
  line.length > 200 ||
  !line.trim() ||
  line.includes("\n")
) {
  throw new Error(`entry line fails the gate: ${line.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
