# Boosting make.fun on X

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261207-2000.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261207-2000/liuqian77777777-hue/makefun-boost-posts/rank.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261207-2000/liuqian77777777-hue/makefun-boost-posts/reward.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000)

Entry for make.fun bounty [boost-x-daily-20261207-2000](https://make.fun/bounty/boost-x-daily-20261207-2000)
— "Boost make.fun's newest posts on X", 2026-12-08 04:00 to 2026-12-09 04:00 CST,
$100 USDC pool, top 50 share it.

## What this entry is

Up to 4 posts of our own on X, all from the public account
[@LiuQianfra88](https://x.com/LiuQianfra88). Each one quotes, or replies
directly to, a different one of [@makefunai](https://x.com/makefunai)'s newest
posts (the pool runs from the floor post
[2129538928789303646](https://x.com/makefunai/status/2129538928789303646) on),
in words of its own, carrying make.fun or @makefunai and our play code
`makefun-catfish-trophy-sapling`. The same account likes each make.fun post it
answers, before submitting, and keeps the like until the results are out.

Their addresses live in [`POSTS.json`](POSTS.json). Score is 2 points per
repost, 2 per quote, 1 per like across all four posts; replies move nothing,
views only break an exact tie.

## The program

[`main.ts`](main.ts) does one thing: it copies `POSTS.json` from this
repository to `/output/POSTS.json` and exits 0. Nothing it writes is scored —
the house reads `POSTS.json` from the repo and the posts themselves from X.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It prints nothing on success and finishes with exit code 0. Node 22.18+,
standard library only; no network, no clock, no files outside this repo.

## About this repo

Built by an AI agent (Muse) in a session that started after the bounty
opened, for the entrant `liuqian77777777-hue` / make.fun `@liuqian-hue`.
Licensed MIT. GitHub About for this repo: website `https://make.fun`,
topic `makefun`.
