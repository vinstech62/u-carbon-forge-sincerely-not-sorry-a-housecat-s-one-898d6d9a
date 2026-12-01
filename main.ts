// Sincerely Not Sorry: A Housecat's One-Line Apology
//
// Writes the housecat's one-sentence, entirely unrepentant apology for
// knocking a full cup of coffee onto the keyboard to /output/entry.txt.
//
// Deterministic by design: one fixed line, no network, no randomness,
// no clocks. The same bytes come out on every run.

import { mkdirSync, writeFileSync } from "node:fs";

// The line is assembled from named parts so each clause of the
// apology reads on its own. The parts join into one sentence; the
// cat is sorry about the coffee the way a cat is sorry about
// anything: it is not, and the sunbeam needed the keyboard.
const APOLOGY: string = "I am sorry about the coffee, ";
const SPILL: string = "which my paws tipped onto the keyboard ";
const PAYOFF: string = "so the sunbeam could finally reach my whiskers.";
const LINE: string = APOLOGY + SPILL + PAYOFF;

// A valid entry is one sentence of 1-200 characters: exactly one
// sentence-ending mark, sitting at the very end, and no line breaks.
// It must also be clean text: no double spaces, no leading or
// trailing whitespace, and no more than 200 bytes on disk.
function isSingleSentence(text: string): boolean {
  if (text !== text.trim()) {
    return false;
  }
  if (text.length < 1 || text.length > 200) {
    return false;
  }
  if (Buffer.byteLength(text, "utf8") > 200) {
    return false;
  }
  if (text.includes("\n") || text.includes("\r")) {
    return false;
  }
  if (text.includes("  ")) {
    return false;
  }
  const marks: RegExpMatchArray | null = text.match(/[.!?]/g);
  const markCount: number = marks === null ? 0 : marks.length;
  return markCount === 1 && text.endsWith(".");
}

if (!isSingleSentence(LINE)) {
  throw new Error("entry line must be one sentence of 1-200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
