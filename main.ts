import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// It Works on My Machine: One Line Excuse. Running this program writes the entry line to
// /output/entry.txt, where the competition's gate checks it and the judge
// compares it with rival lines on humour, specificity, and relatability.
const LINE =
  "It works on my machine because my laptop still points to localhost:3000, talks to the QA database, and thinks today is 2022-03-14 in Pacific Time.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 200;

// The gate accepts 1 to 200 characters; refuse to write anything outside
// it, so an accidental edit can never produce an invalid entry.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > MAX_CHARS) {
  throw new Error(
    `line is ${charCount} characters, outside the 1-${MAX_CHARS} gate limit`,
  );
}

// One line means one line: a stray newline would still pass the character
// gate but break the brief, so refuse it here too.
if (LINE.includes("\n")) {
  throw new Error("line contains a newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");

// Read back what was written and compare verbatim: a mismatch means the
// entry on disk is not the line above, so fail here instead of letting the
// gate read a bad file.
if (readFileSync(OUTPUT_PATH, "utf8") !== LINE) {
  throw new Error("written entry does not match the line");
}

console.log(`${LINE} (${charCount}/${MAX_CHARS} characters)`);
