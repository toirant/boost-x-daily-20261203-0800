// Entry program for the make.fun "Boost make.fun's newest posts on X" bounty
// (boost-x-daily-20261203-0800, Node 22, standard library only, no network).
//
// The entry itself is the posts: up to 4 posts of our own on X, all from one
// public account, each quoting a different one of make.fun's newest posts on
// x.com/makefunai, with make.fun or @makefunai and our play code in each
// one's own words. This program only carries POSTS.json — the list of those
// posts' addresses — from the repository root into the output directory, so
// the house can read it. Nothing this program writes is scored.
//
// It runs twice and must finish with exit code 0 each time, writing the same
// bytes both times. It never deletes the output directory itself (the grader
// mounts it), it only creates it when missing and writes one file into it.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POSTS_FILE = 'POSTS.json';

// An X post address, as X shows it. Accepts x.com and twitter.com, with or
// without www./mobile., and the /i/web/status/<id> form; a query or fragment
// after the id is read past. The id is digits only.
const POST_URL_RE =
  /^https?:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:i\/web\/status\/|[^/]+\/status\/)(\d+)(?:[?#].*)?$/;

function postId(url: string): string | null {
  const m = POST_URL_RE.exec(url.trim());
  return m ? m[1] : null;
}

function validatePosts(): void {
  const raw = readFileSync(join(BOT_DIR, POSTS_FILE), 'utf8');
  const data: unknown = JSON.parse(raw);
  if (typeof data !== 'object' || data === null || !Array.isArray((data as { posts?: unknown }).posts)) {
    throw new Error('POSTS.json must be an object with a "posts" array');
  }
  const posts = (data as { posts: unknown[] }).posts;
  if (posts.length < 1 || posts.length > 4) {
    throw new Error(`POSTS.json must name 1 to 4 posts, found ${posts.length}`);
  }
  const seen = new Set<string>();
  for (const entry of posts) {
    if (typeof entry !== 'string') {
      throw new Error('every entry of POSTS.json "posts" must be a string URL');
    }
    const id = postId(entry);
    if (id === null) {
      throw new Error(`not an X post address: ${entry}`);
    }
    // The placeholder id 0 stands for a post not made yet; it is exempt from
    // the duplicate check so the file validates before the posts exist.
    if (id !== '0') {
      if (seen.has(id)) {
        throw new Error(`the same post is named twice: ${entry}`);
      }
      seen.add(id);
    }
  }
}

validatePosts();
mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, POSTS_FILE), join(OUTPUT_DIR, POSTS_FILE));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
// The two runs must write the same bytes: confirm the copy is byte-identical
// to the source before exiting, so a partial or altered write fails loudly.
const sourceBytes = readFileSync(join(BOT_DIR, POSTS_FILE));
const copiedBytes = readFileSync(join(OUTPUT_DIR, POSTS_FILE));
if (!sourceBytes.equals(copiedBytes)) {
  console.error('POSTS.json copy does not match the source byte for byte');
  process.exit(1);
}
