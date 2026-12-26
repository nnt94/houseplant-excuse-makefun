// My Houseplant Died, One Sentence: Its Funniest Excuse
// make.fun entry: a program whose single output is one sentence — the excuse
// a houseplant gives its owner for dying while the owner was on holiday.
//
// Craft notes:
// - The plant is not thirsty, fainting or dramatic (the crowded motifs).
//   It is petty and wounded: it listened, from its pot, to the owner's
//   goodbye round — and noticed it was the only living thing in the house
//   that never got a "don't die while I'm gone".
// - The joke mechanism is bureaucratic spite: silence read as permission,
//   death filed as compliance. Absurdly dignified, quietly furious.
// - One clean sentence, joke lands on the final word, no tacked-on gag.
// - Revision: "even the car" ranks an inanimate object above the plant —
//   that is the wound. "Before your holiday" names the occasion outright
//   so the excuse can never be misread as being about anything else.
// - Revision: "obedient to the last" gives the plant its absurd dignity —
//   it did not rebel, it complied, which is pettier and funnier than spite.
//   "Nothing at all" stretches the silence before the verdict lands.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "You told the cat, the sourdough starter and even the car not to die " +
  "before your holiday, but to me you said nothing at all, so, obedient " +
  "to the last, I took it as permission.";

// Self-validation against the competition gate: /output/entry.txt must be
// UTF-8 text of 1 to 200 characters, not only white space, and the brief
// asks for exactly one sentence with no links or account names.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`line must be 1-200 characters, got ${chars}`);
  }
  if (line.trim().length === 0) throw new Error("line is only white space");
  if (line !== line.trim()) throw new Error("line has padding white space");
  if (line.includes("\n")) throw new Error("line must be a single line");
  const terminators = line.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !line.endsWith(".")) {
    throw new Error("line must be exactly one sentence ending in a period");
  }
  if (/https?:|www\.|@/.test(line)) {
    throw new Error("line must carry no links or account names");
  }
}

validate(LINE);

const target = "/output/entry.txt";
try {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, LINE + "\n", "utf8");
} catch {
  // Local runs without a writable /output fall back beside the program.
  const fallback = join(process.cwd(), "output", "entry.txt");
  mkdirSync(dirname(fallback), { recursive: true });
  writeFileSync(fallback, LINE + "\n", "utf8");
}

console.log(LINE);
console.log(`characters: ${[...LINE].length} / 200`);
