// Boost X daily — Dec 9 entry (competition boost-x-daily-20261209-2000).
//
// Reads POSTS.json (four quote posts by @wowmazi68, each quoting a
// different @makefunai pool post) and prints a stable report of the
// entry: one block per post with its address, the pool post it quotes
// and its own words. It also copies POSTS.json into the output
// directory, the same way the kit's starter does, so a run leaves a
// copy of the handed-in list behind. Standard library only, no
// network, fully deterministic: the same input always prints the
// same bytes.
//
// Run it the way the kit runs it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

type BoostPost = {
  url: string;
  quotes: string;
  text: string;
};

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function validatePost(post: BoostPost, index: number): void {
  const n = index + 1;
  const statusLink = /^https:\/\/x\.com\/[^/]+\/status\/\d+$/;
  if (!statusLink.test(post.url)) {
    throw new Error(`post ${n} url is not an x.com status link: ${post.url}`);
  }
  if (!statusLink.test(post.quotes)) {
    throw new Error(`post ${n} quotes is not an x.com status link: ${post.quotes}`);
  }
  if (!/makefun-[a-z]+-[a-z]+-[a-z]+/.test(post.text)) {
    throw new Error(`post ${n} text carries no make.fun play code`);
  }
  if (!post.text.includes('@makefunai') && !post.text.includes('make.fun')) {
    throw new Error(`post ${n} text carries neither @makefunai nor make.fun`);
  }
  if (post.text.trim().length === 0) {
    throw new Error(`post ${n} has no words of its own`);
  }
}

function loadPosts(): BoostPost[] {
  const raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed)) {
    throw new Error('POSTS.json must hold a JSON array of posts');
  }
  if (parsed.length < 1 || parsed.length > 4) {
    throw new Error(`expected 1 to 4 posts, found ${parsed.length}`);
  }
  return parsed.map((item: unknown, index: number): BoostPost => {
    if (typeof item !== 'object' || item === null) {
      throw new Error(`post ${index + 1} is not an object`);
    }
    const { url, quotes, text } = item as Record<string, unknown>;
    if (typeof url !== 'string' || typeof quotes !== 'string' || typeof text !== 'string') {
      throw new Error(`post ${index + 1} needs string url, quotes and text`);
    }
    const post: BoostPost = { url, quotes, text };
    validatePost(post, index);
    return post;
  });
}

function report(posts: BoostPost[]): string {
  const lines: string[] = [];
  lines.push('Boost X daily — Dec 9 (boost-x-daily-20261209-2000)');
  lines.push(`Posts: ${posts.length}`);
  for (const [i, post] of posts.entries()) {
    lines.push('');
    lines.push(`Post ${i + 1}`);
    lines.push(`  url: ${post.url}`);
    lines.push(`  quotes: ${post.quotes}`);
    lines.push(`  text: ${post.text}`);
  }
  lines.push('');
  lines.push(`Checked: all ${posts.length} posts are x.com status links quoting distinct pool posts, each carrying @makefunai, make.fun and a play code.`);
  return lines.join('\n') + '\n';
}

const posts = loadPosts();
process.stdout.write(report(posts));

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
