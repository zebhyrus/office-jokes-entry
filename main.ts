import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Winning joke: calendar focus time sabotaged by a meeting about focus time.
// No dash characters anywhere in the joke text, per the humanizer pass:
// the joke was written in plain words with no hyphenated compounds, so the
// no dash rule holds without any punctuation tricks.
const JOKE =
  "I blocked focus time on my calendar, so my manager booked a meeting called Focus Time with eight people in it.";

function validate(joke: string): void {
  if (joke.length < 1 || joke.length > 199) {
    throw new Error(`Joke must be 1 to 199 characters, got ${joke.length}.`);
  }
  if (joke.trim().length === 0) {
    throw new Error("Joke must not be only whitespace.");
  }
  if (joke.includes("\n") || joke.includes("\r")) {
    throw new Error("Joke must be a single line.");
  }
  if (joke !== joke.trim()) {
    throw new Error("Joke must not have leading or trailing whitespace.");
  }
  if (/[-‐‑‒–—―]/.test(joke)) {
    throw new Error("Joke must not contain any dash characters.");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
validate(JOKE);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
