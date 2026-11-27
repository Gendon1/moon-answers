// main.ts — The Moon Finally Answers Back
// Writes the Moon's single-line reply to /output/entry.txt, deterministically:
// the same line, byte for byte, on every run. No input, no network, no
// randomness — the text below is the whole entry.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Four billion years of wishes, howls and 3 a.m. promises, and my answer is: no, I will not make him text you back.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Sanity guard: the gate wants 1–240 characters of non-whitespace text.
if (ENTRY.length < 1 || ENTRY.length > 240 || !ENTRY.trim()) {
  throw new Error(`Entry is ${ENTRY.length} characters — outside the 1–240 gate.`);
}
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
