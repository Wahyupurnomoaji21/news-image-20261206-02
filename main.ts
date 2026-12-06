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
// Before the copy, the source is validated: it must start with the JPEG
// SOI marker (0xFFD8) and stay within the gate's 1 MiB size cap, so a
// corrupt or oversized file fails loudly instead of producing an
// invalid entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Gate limits from the competition rules: at most 1 MiB, and the file
// is a JPEG, told apart by its first bytes.
const MAX_BYTES = 1_048_576;
const JPEG_SOI = 0xffd8;

// Where this program lives, resolved from its own module URL — never a
// relative path, so it works from any working directory.
function repoRoot(): string {
  return dirname(fileURLToPath(import.meta.url));
}

// The grader's output directory, or a local fallback for manual runs.
function outputDir(here: string): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
}

// Read the stored front page and check it is a whole, in-limit JPEG
// before anything is written out.
function loadValidatedSource(sourcePath: string): Buffer {
  const bytes = readFileSync(sourcePath);
  if (bytes.length === 0) {
    throw new Error(`Source image is empty: ${sourcePath}`);
  }
  if (bytes.length > MAX_BYTES) {
    throw new Error(
      `Source image is ${bytes.length} bytes, over the ${MAX_BYTES} byte cap`,
    );
  }
  if (bytes.readUInt16BE(0) !== JPEG_SOI) {
    throw new Error(
      `Source image is not a JPEG (missing SOI marker): ${sourcePath}`,
    );
  }
  return bytes;
}

// Copy the validated bytes to the output directory, unchanged, then
// read the destination back and confirm it holds exactly the same
// number of bytes that were written.
function publish(bytes: Buffer, outDir: string): string {
  mkdirSync(outDir, { recursive: true });
  const destination = join(outDir, "entry.png");
  writeFileSync(destination, bytes);
  const written = readFileSync(destination);
  if (written.length !== bytes.length) {
    throw new Error(
      `Output size mismatch: wrote ${bytes.length} bytes, ` +
        `destination holds ${written.length}`,
    );
  }
  return destination;
}

function main(): void {
  const here = repoRoot();
  const source = join(here, "assets", "entry.png");
  const bytes = loadValidatedSource(source);
  const destination = publish(bytes, outputDir(here));
  console.log(`Wrote ${destination} (${bytes.length} bytes)`);
}

main();
