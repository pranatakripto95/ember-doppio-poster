// Ember Doppio Poster — make.fun entry program (Node 22, standard library only).
//
// The entry itself is the X post: an original Doppio poster, posted from a public
// account with the sponsor's caption and a make.fun play code. This program only
// hands the house the post's address: it reads POST.json from the repository and
// writes it unchanged to /output/POST.json, where the gate reads it. Nothing it
// writes about the post is scored — the house reads the post itself through
// FxTwitter and writes its counts to /output/post.counts.json afterwards.
//
// Run locally the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// It prints nothing on success. No network, no wall clock, no files outside the
// repository, so repeated runs write the same bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(BOT_DIR, "POST.json");
const target = join(OUTPUT_DIR, "POST.json");

let raw: string;
try {
  raw = readFileSync(source, "utf8");
} catch (err) {
  console.error(`POST.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch (err) {
  console.error(`POST.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

if (
  typeof parsed !== "object" ||
  parsed === null ||
  typeof (parsed as { url?: unknown }).url !== "string" ||
  !(parsed as { url: string }).url.startsWith("https://")
) {
  console.error("POST.json must be an object with a string https url, e.g. {\"url\": \"https://x.com/<handle>/status/<id>\"}");
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(target, raw);
