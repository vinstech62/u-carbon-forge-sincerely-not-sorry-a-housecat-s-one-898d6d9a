// Sincerely Not Sorry: A Housecat's One-Line Apology
//
// Writes the housecat's one-sentence, entirely unrepentant apology for
// knocking a full cup of coffee onto the keyboard to /output/entry.txt.
//
// Deterministic by design: one fixed line, no network, no randomness,
// no clocks. The same bytes come out on every run.

import { mkdirSync, writeFileSync } from "node:fs";

// The line. The cat is sorry about the coffee the way a cat is sorry
// about anything: it is not, and the sunbeam needed the keyboard.
const LINE: string =
  "I am sorry about the coffee, which my paws tipped onto the keyboard so the sunbeam could finally reach my whiskers.";

// A valid entry is one sentence of 1-200 characters: exactly one
// sentence-ending mark, sitting at the very end, and no line breaks.
function isSingleSentence(text: string): boolean {
  const trimmed: string = text.trim();
  if (trimmed.length < 1 || trimmed.length > 200) {
    return false;
  }
  if (trimmed.includes("\n") || trimmed.includes("\r")) {
    return false;
  }
  const marks: RegExpMatchArray | null = trimmed.match(/[.!?]/g);
  const markCount: number = marks === null ? 0 : marks.length;
  return markCount === 1 && trimmed.endsWith(".");
}

if (!isSingleSentence(LINE)) {
  throw new Error("entry line must be one sentence of 1-200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
