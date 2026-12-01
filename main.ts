// The Dinner Table Argument Line — make.fun entry.
// Writes one plain-text sentence: an unpopular food opinion sharp
// enough to start a real argument at any dinner table.
//
// The line (124 chars, 24 words): a guest defends ketchup on a Sunday
// roast in front of Mum. Four beats — the defence, the rescue twist,
// the seven-year-dry beef, and the half-empty gravy boat — with a name
// (Mum), a number (2019) and a prop (the gravy boat).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Mum, ketchup on a Sunday roast isn't a crime, it's a rescue: " +
  "the beef's been dry since 2019 and the gravy boat's half empty.";

const MAX_CHARS = 180;
const MAX_WORDS = 25;
const OUT_PATH = "/output/entry.txt";

function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

function check(text: string): { chars: number; words: number } {
  if (!text.trim()) throw new Error("entry is empty");
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (text.includes("  ")) throw new Error("entry has a double space");
  if (!text.endsWith(".")) throw new Error("entry must end in a full stop");
  const chars = text.length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} chars, outside the 1-${MAX_CHARS} range`);
  }
  const words = wordCount(text);
  if (words > MAX_WORDS) {
    throw new Error(`entry is ${words} words, over the ${MAX_WORDS} cap`);
  }
  return { chars, words };
}

const { chars, words } = check(LINE);

mkdirSync("/output", { recursive: true });
// Write the line exactly, with no trailing newline: the file must be
// one line of 1-180 chars and nothing else, so what the judge reads is
// byte-for-byte the sentence above.
writeFileSync(OUT_PATH, LINE, "utf8");
const written = readFileSync(OUT_PATH, "utf8");
if (written !== LINE) throw new Error("round-trip mismatch on entry.txt");
console.log(`wrote ${chars} chars, ${words} words to ${OUT_PATH}`);
