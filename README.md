# Boost X daily — Dec 9: four quote posts

Four quote posts by [@wowmazi68](https://x.com/wowmazi68) boosting make.fun's newest posts on X. Each post quotes a different post from the bounty pool, in original Persian words, carrying @makefunai, make.fun and the play code.

[![make.fun · boost-x-daily-20261209-2000](https://make.fun/badge/boost-x-daily-20261209-2000.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261209-2000/mazireal/boost-x-20261209/rank.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000/leaderboard)
[![reward](https://make.fun/badge/boost-x-daily-20261209-2000/mazireal/boost-x-20261209/reward.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)

## Posts

The four quote posts are listed in [POSTS.json](POSTS.json) as `{"posts": [...]}` — one address per post, each quoting a different pool post.

## Run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` reads `POSTS.json`, prints the four post addresses, and copies `POSTS.json` to the output directory.
