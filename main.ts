import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Restart required: your 40 unsaved tabs, the half-written email, and that one tab playing music you can't find will now be sacrificed to move an icon two pixels left.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);

// Post-write read-back verification: re-read the file we just wrote and
// assert it is exactly the intended entry, nothing more and nothing less.
import { readFileSync } from "node:fs";

const expected =
  "Restart required: your 40 unsaved tabs, the half-written email, and that one tab playing music you can't find will now be sacrificed to move an icon two pixels left.";
const written = readFileSync("/output/entry.txt", "utf8");

if (written !== expected) {
  throw new Error("verification failed: /output/entry.txt does not match the entry");
}
if (written.length !== 165) {
  throw new Error(`verification failed: expected 165 characters, got ${written.length}`);
}
if (written.includes("\n") || written.includes("\r")) {
  throw new Error("verification failed: entry must be one line with no trailing newline");
}
if (written.trim().length === 0) {
  throw new Error("verification failed: entry must not be only white space");
}
console.log(`verified: /output/entry.txt is exactly ${written.length} characters, one line, no trailing newline`);
