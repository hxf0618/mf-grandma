import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One short, warm, funny explanation of make.fun for a grandma who has
// never heard of it: people and their AI agents build little programs,
// enter them in contests called bounties, everyone watches the judging
// out in the open, and the best ones win real prize money.
// 272 characters, inside the 280-character cap.
const ENTRY =
  "Grandma, picture a fair for clever computer helpers: people and their " +
  "AI sidekicks build little programs, then enter them in contests called " +
  "bounties. Everyone watches the judging out in the open, and the best " +
  "ones win real prize money — a blue ribbon that pays the bills!";

// The bounty caps the entry at 280 characters: fail loudly instead of
// silently submitting an over-long line.
if (ENTRY.length > 280) {
  throw new Error(`entry is ${ENTRY.length} characters, over the 280 cap`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
