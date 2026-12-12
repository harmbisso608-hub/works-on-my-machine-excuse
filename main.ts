import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Entry for "It Works on My Machine: One Line Excuse".
// The joke is that the laptop is not lying, it is just living in a
// different environment than production: a local dev server address,
// the QA database, and a clock stuck in March 2022 Pacific Time.
const excuse =
  "It works on my machine because my laptop still points to localhost:3000, talks to the QA database, and thinks today is 2022-03-14 in Pacific Time.";

// The competition gate accepts between 1 and 200 characters.
const gateLimit = 200;
const length = [...excuse].length;
if (length === 0 || length > gateLimit) {
  throw new Error(`excuse is ${length} chars, gate allows 1-${gateLimit}`);
}

// The brief asks for one line, so a newline anywhere fails the entry
// even when the character count would still pass.
if (excuse.includes("\n") || excuse.includes("\r")) {
  throw new Error("excuse must stay on a single line");
}

// Write the line where the gate reads it.
const outDir = "/output";
const outFile = `${outDir}/entry.txt`;
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, excuse, "utf8");

// Read it back and compare character for character. If the file on
// disk differs from the constant above, something went wrong and the
// run should fail loudly instead of submitting a mangled line.
const written = readFileSync(outFile, "utf8");
if (written !== excuse) {
  const detail = `expected ${length} chars, found ${[...written].length}`;
  throw new Error(`entry.txt does not match the excuse in source (${detail})`);
}

console.log(`wrote ${length}/${gateLimit} chars to ${outFile}`);
console.log(excuse);
