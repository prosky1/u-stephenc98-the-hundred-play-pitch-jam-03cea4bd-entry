// The Hundred-Play Pitch Jam — entry program.
// Writes one four-line game pitch to /output/entry.txt.
// The pitch: "Return to Sender" — postman of a town whose houses move
// every morning. Winner of a 5-variant internal pairwise tournament
// judged on the competition's own criteria (replayability first,
// then originality, clarity, buildability).
//
// The gate requires /output/entry.txt to be UTF-8 text of 1 to 800
// characters, and the brief caps the pitch at 120 words, so the
// program checks both caps before writing and fails loudly instead
// of handing the judge an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";

const PITCH: string = [
  "Name: Return to Sender",
  "Hook: You are the postman of a town where the houses move every morning, so yesterday's map is today's lie.",
  "Core loop: You grab a letter, read its address, sprint through streets that shifted overnight, and knock before the house wanders off again.",
  "Why replay: Addresses, streets, and shortcuts reshuffle each dawn, residents leave new clues and grudges, and every delivered letter rewrites tomorrow's map.",
].join("\n");

const TEXT: string = PITCH + "\n";

if (PITCH.split("\n").length !== 4) {
  throw new Error(`pitch must be exactly four lines, got ${PITCH.split("\n").length}`);
}
if (PITCH.split(/\s+/).length > 120) {
  throw new Error(`pitch exceeds 120 words: ${PITCH.split(/\s+/).length}`);
}
if (TEXT.length > 800 || TEXT.trim().length === 0) {
  throw new Error(`entry text must be 1-800 characters, got ${TEXT.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
