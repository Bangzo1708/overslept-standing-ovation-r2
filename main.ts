// The Funniest Excuse You Overslept With — one line, 120 characters max.
//
// Three candidates considered:
//   A. "Alarm rang 9 times, I snoozed 9 times, woke 3 hours late. Perfect record, wrong sport."
//      Receipt numbers and a dry verdict, but snoozing is the most reheated
//      oversleeping excuse there is; the judge brief punishes exactly that.
//   B. "I dreamed I made the 9am meeting, took notes, got praised. Woke at 10:12 — dream-me deserves my salary."
//      Relatable and concrete, but dreaming you already went to work is a
//      well-worn meme; only the salary twist is fresh.
//   C. The alarm-as-applause line below. Freshest turn of the three: the
//      alarm is not ignored or snoozed, it is misheard as praise, and the
//      sleeper actively performs instead of waking. Two concrete times
//      (6 and 10) bracket the damage, the bow sets up the standing
//      ovation, and it lands in a single reading with no padding.
//
// Picked: C — most original image, clearest oversleeping excuse, tightest rhythm.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "Alarm rang at 6; I dreamed it was applause, took a bow, and slept through my standing ovation until 10.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
chmodSync("/output/entry.txt", 0o644);
