// The GPS Swears It Was a Shortcut — make.fun entry (u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9)
//
// The entry is the GPS's own one-line excuse for sending the driver down
// the wrong road:
//   "That cul-de-sac was listed as a high-speed orbital bypass on the 1994
//    Encarta CD-ROM, which is legally binding in this vehicle."
// 127 characters. Two turns stack inside one breath: first the dead-end
// cul-de-sac is absurdly upgraded to a "high-speed orbital bypass", then
// the kicker declares a 1994 Encarta CD-ROM "legally binding in this
// vehicle" — the GPS cites obsolete software as case law and refuses to
// back down. Smug, defensive, blaming the map, never the driver.
//
// The program writes that single text to /output/entry.txt. It validates
// the entry against the bounty gate before writing: UTF-8 text, 1 to 200
// characters, one line, no leading or trailing white space. Anything else
// fails loudly instead of shipping a gate-invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "That cul-de-sac was listed as a high-speed orbital bypass on the 1994 Encarta CD-ROM, which is legally binding in this vehicle.";

const MAX_CHARS = 200;

function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `entry is ${text.length} characters, over the ${MAX_CHARS}-character gate`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not carry leading or trailing white space");
  }
}

function main(): void {
  validateEntry(ENTRY);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(
    `wrote ${ENTRY.length}-character entry to ${join(outDir, "entry.txt")}`,
  );
}

main();
