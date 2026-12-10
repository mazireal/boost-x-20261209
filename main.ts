// Boost X daily — Dec 9: list the four quote posts and hand POSTS.json onward.
//
// The house reads POSTS.json from this repository; this program only checks
// the list is well formed and copies it into the output directory, exactly
// as the kit requires a program to do. Standard library only, no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir: string = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const sourcePath: string = join(botDir, "POSTS.json");
const raw: string = readFileSync(sourcePath, "utf8");
const parsed: unknown = JSON.parse(raw);

if (typeof parsed !== "object" || parsed === null || !("posts" in parsed)) {
  throw new Error("POSTS.json must be an object with a posts list");
}
const posts: unknown = (parsed as { posts: unknown }).posts;
if (!Array.isArray(posts)) {
  throw new Error("POSTS.json posts must be a list");
}
if (posts.length < 1 || posts.length > 4) {
  throw new Error(`POSTS.json must name 1 to 4 posts, found ${posts.length}`);
}

const statusPattern =
  /^https?:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:i\/web\/status\/(\d+)|[^/]+\/status\/(\d+))/;

const seenIds = new Set<string>();

for (const entry of posts) {
  if (typeof entry !== "string") {
    throw new Error("every post in POSTS.json must be a URL string");
  }
  const match = statusPattern.exec(entry);
  if (match === null) {
    throw new Error(`not an X status URL: ${entry}`);
  }
  const postId: string = match[1] ?? match[2];
  if (!/^\d+$/.test(postId)) {
    throw new Error(`status id is not numeric: ${entry}`);
  }
  if (seenIds.has(postId)) {
    throw new Error(`post named twice in POSTS.json: ${postId}`);
  }
  seenIds.add(postId);
}

for (const entry of posts as string[]) {
  console.log(entry);
}
console.log(`${posts.length} post(s) listed in POSTS.json`);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), raw);
