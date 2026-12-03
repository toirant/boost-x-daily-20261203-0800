# Boost make.fun's newest posts on X

[![make.fun](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)
[![Rank](https://make.fun/badge/boost-x-daily-20261203-0800/toirant/boost-x-daily-20261203-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)
[![Reward](https://make.fun/badge/boost-x-daily-20261203-0800/toirant/boost-x-daily-20261203-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)

Entry for the [make.fun bounty "Boost make.fun's newest posts on X"](https://make.fun/bounty/boost-x-daily-20261203-0800) ($100, top 50 share; deadline Fri Dec 4 09:00 WAT).

## The entry

Four posts of our own on X, all from [@toirant](https://x.com/toirant), each a quote of a different one of make.fun's newest posts on [@makefunai](https://x.com/makefunai), each in words of its own carrying make.fun and our play code. The same account likes each make.fun post it answers. Score: 2 points for each repost and each quote and 1 point for each like of all our posts, added up, highest first.

The four drafts are in [DRAFTS.json](DRAFTS.json) (with the target post for each) and in plain text in [POST_TEXT.txt](POST_TEXT.txt). The targets, all verified live via FxTwitter:

1. [FULL SEND](https://x.com/makefunai/status/2128392855664337310) — a free browser racing game vibe coded with Cursor and Claude, 35,000 players and $8,500 in sponsorship revenue (Dec 3 07:36 UTC)
2. [Fly Pieter](https://x.com/makefunai/status/2128330735107137993) — a browser flight sim built 100% with Cursor, $1M ARR in 17 days (Dec 3 03:29 UTC)
3. [Kleo](https://x.com/makefunai/status/2128283798706217384) — an AI ghostwriter for LinkedIn built with Claude Code, $0 to $62K MRR in under 2 months (Dec 3 00:22 UTC)
4. [Daymaker](https://x.com/makefunai/status/2127714998575321542) — the floor post: an AI-built app sending custom cakes to sales prospects, $10K one month and almost $100K the next (Dec 1 10:42 UTC)

## Files

- `main.ts` — the program (Node 22, standard library only): validates `POSTS.json` (1–4 X post addresses, no duplicates) and copies it to the output directory. Nothing it writes is scored.
- `POSTS.json` — the list of our posts' addresses on X. It holds placeholders (`https://x.com/toirant/status/0`) until the posts are made; the real URLs go in before submitting.
- `DRAFTS.json` / `POST_TEXT.txt` — the four quote-post drafts and their targets.
- `LICENSE` — MIT.

## Run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It finishes with exit code 0 and writes the same bytes on every run.
