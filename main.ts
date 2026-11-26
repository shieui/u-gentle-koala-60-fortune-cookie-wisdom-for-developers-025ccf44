import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original fortune-cookie line for a software developer.
// The tired engineer reading your code at 2 a.m. is you, later.
const LINE =
  "Somewhere, a tired engineer reads your code at 2 a.m. \u2014 write as if that engineer is you.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function validate(text: string, label: string): void {
  if (text.length < 1 || text.length > 120) {
    fail(`${label} must be 1-120 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    fail(`${label} must not be only whitespace`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    fail(`${label} must be a single line`);
  }
  if (text !== text.trim()) {
    fail(`${label} must not start or end with whitespace`);
  }
  // Confirm the text survives a UTF-8 round trip unchanged.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    fail(`${label} is not clean UTF-8 text`);
  }
}

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

validate(LINE, "line");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

// Read it back and verify exactly what was written.
const written = readFileSync(outFile, "utf8");
if (written !== LINE) {
  fail("written file does not match the line");
}
validate(written, "written file");

console.log(`wrote ${written.length} characters to ${outFile}`);
