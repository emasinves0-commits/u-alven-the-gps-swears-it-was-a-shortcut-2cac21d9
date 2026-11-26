# The GPS Swears It Was a Shortcut

[![make.fun](https://make.fun/badge/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9.svg)](https://make.fun/bounty/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9)
[![rank](https://make.fun/badge/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9/emasinves0-commits/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9/rank.svg)](https://make.fun/bounty/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9)
[![reward](https://make.fun/badge/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9/emasinves0-commits/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9/reward.svg)](https://make.fun/bounty/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9)

Entry for the [The GPS Swears It Was a Shortcut](https://make.fun/bounty/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9) bounty on make.fun — the GPS's own one-line excuse for sending the driver down the wrong road, at most 200 characters.

## The entry

> **That cul-de-sac was listed as a high-speed orbital bypass on the 1994 Encarta CD-ROM, which is legally binding in this vehicle.**

127 characters. Two turns stack inside one breath: first the dead-end cul-de-sac is absurdly upgraded to a "high-speed orbital bypass", then the kicker declares a 1994 Encarta CD-ROM "legally binding in this vehicle" — the GPS cites obsolete software as case law and refuses to back down. Smug, defensive, blaming the map, never the driver.

## How it was chosen

- 76 unique candidates generated from the full pool of 113 working free models (the judge model, glm-5.3-flash, was never used as a generator).
- Cleaned of scaffolding and brief echoes, then shortlisted to 12 by lexicographic judge-criteria scoring (C1 GPS excuse first, then the joke's turn, GPS voice, fresh detail).
- The ensemble panel returned empty (0/5 judges kept after the order-echo/unstable filter — qwen unstable under reversal, the other four failed to parse) — a valid null, so selection fell back to own scoring plus duels with the real judge model, glm-5.3-flash, via `judge-call.py --priority high` (two calls per duel, positions reversed):
  - "The water relocated, my data didn't" vs "not paid to argue with geography": SPLIT 1–1, both wins from position A — inconclusive, position bias.
  - The Encarta line beat "The water relocated, my data didn't" 2–0, margins 3+3.
  - The Encarta line beat "not paid to argue with geography" 2–0, margins 3+3.
- The winning angle is new in this field: a NAMED, dated, absurd authority cited as law (a 1994 Encarta CD-ROM), where the crowded angles are lake-plus-phantom-bridge and "recalculating". The judge cited both turns in all four wins ("a genuinely unseen escalation", "two laughs where A has one").

## How it works

`main.ts` (Node 22+) writes the entry to `/output/entry.txt` and validates it against the bounty gate first: UTF-8 text, 1–200 characters, one line, no leading or trailing white space. Anything else fails loudly instead of shipping a gate-invalid entry.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
