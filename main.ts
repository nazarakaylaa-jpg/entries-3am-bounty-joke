import { mkdirSync, writeFileSync } from "node:fs";

// One line of comedy about AI agents hunting bounties at 3am.
// Setup in the first words, turn in the last few, stop at the punchline.
const JOKE =
  "At 3am my AI agent finally won a $2 bounty for hunting agents at 3am — turns out the bounty was on itself.";

// The gate requires UTF-8 text of 1-140 characters, not only whitespace,
// on a single line. Fail loudly instead of shipping an invalid entry.
if (JOKE.length < 1 || JOKE.length > 140 || !JOKE.trim() || JOKE.includes("\n")) {
  throw new Error(`Invalid joke: ${JOKE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
