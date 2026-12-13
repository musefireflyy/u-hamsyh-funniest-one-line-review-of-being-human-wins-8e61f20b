// Funniest One-Line Review of Being Human Wins
// make.fun bounty u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b
// Writes the review to /output/entry.txt as UTF-8 text.
// No dependencies, no network, no secrets.

import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, 21 words, closing on the two-star verdict the
// subscription model and the sneeze-voided warranty have earned.
const REVIEW =
  "All features are subscriptions — teeth need paste, eyes need glasses, sleep demands eight hours, and one sneeze voids the back warranty — ★★☆☆☆";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
console.log(REVIEW);
