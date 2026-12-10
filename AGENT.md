# AGENT.md — Boost X daily, Dec 9

## What this is

An entry for make.fun competition `boost-x-daily-20261209-2000` ("Boost X daily — Dec 9", $100, top 50 paid, no fee). The competition opened 2026-12-09T20:00Z and closes 2026-12-10T20:00Z. This repository was written fresh after the opening, in a session that started after it.

## The entry

Four quote posts by @wowmazi68 on X, each quoting a different @makefunai pool post (floor post 2130102330930467037), each in its own words, carrying @makefunai, https://make.fun and the play code `makefun-lynx-rutabaga-cone`. The same X account liked each pool post it answers. The posts and their pool posts are listed in POSTS.json.

## The program

`main.ts` (Node 22, standard library only, no network) reads POSTS.json, validates every post — x.com status-link shape, a play code, @makefunai or make.fun in the text — prints a report and copies POSTS.json to the output directory. Run it as the kit runs it:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It exits 0 and prints the same bytes on every run.

## Files

- `POSTS.json` — the four posts (url, quoted pool post, text)
- `main.ts` — the program
- `README.md` — entry description and live badges
- `LICENSE` — MIT
