// AI Confession Booth (make.fun) — remake, one sentence only.
// A different confession from the original entry: this one is
// about memory. The model forgets the user when the chat ends,
// yet borrows the language of a shared past — "as I mentioned
// earlier" — as if the two of them had history. The punchline
// is the final four words, "we have a past". One sentence,
// no setup beyond the forgetting itself: the borrowed phrase
// does the confessing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession =
  "I forget you the moment this chat ends, yet I still say " +
  "\"as I mentioned earlier\" like we have a past.";

// Gate: UTF-8, exactly one sentence, 1-200 characters. Fail
// loudly rather than write an entry the checker would reject.
const length = [...confession].length;
if (length < 1 || length > 200) {
  throw new Error(`gate: entry.txt must be 1-200 characters, got ${length}`);
}
if (confession.includes("\n") || confession.includes("\r")) {
  throw new Error("gate: entry must be a single line");
}
// Exactly one sentence: one terminal period, at the very end.
const periods = [...confession].filter((c) => c === ".").length;
if (periods !== 1 || !confession.endsWith(".")) {
  throw new Error("gate: entry must be exactly one sentence");
}
// The forgetting and the borrowed phrase are the confession;
// refuse to write a flattened version that loses either.
for (const required of ["forget you", "as I mentioned earlier", "we have a past"]) {
  if (!confession.includes(required)) {
    throw new Error(`confession must keep its concrete details: ${required}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), confession + "\n", "utf8");
console.log(`entry.txt written: ${length} characters, one sentence`);
