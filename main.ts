// The Daily Horizon — Sunday, 6 December 2026.
//
// Entry for make.fun "Sum up 6 December's world news in one image".
// The program does one thing: it copies the front-page image stored in
// this repository, byte for byte, to the grader's output directory.
// The image itself (assets/entry.png) is the entry: a photorealistic
// newspaper front page summing up the day's world news — the end of the
// Reko Diq mine siege in Pakistan, the MI6 chief's 600,000 Russian dead
// figure at the Doha Forum, the tunnel fire that killed 26 in China,
// Gambia's presidential vote, the Fort Hood firing-squad execution and
// the surprise US jobs fall.
//
// No network, no drawing, no randomness: the same bytes go out on every
// run, so the two grader runs are byte-identical by construction.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Where this program lives, resolved from its own module URL — never a
// relative path, so it works from any working directory.
const here = dirname(fileURLToPath(import.meta.url));

// The front page, as generated and stored in the repository.
const source = join(here, "assets", "entry.png");

// The grader's output directory, or a local fallback for manual runs.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });

const destination = join(outDir, "entry.png");
copyFileSync(source, destination);

console.log(`Wrote ${destination}`);
