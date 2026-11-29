# Boost make.fun's newest posts on X

[![make.fun](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000)
[![rank](https://make.fun/badge/boost-x-daily-20261129-0000/gemarizkyu/boost-x-daily-20261129-0000-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000)
[![reward](https://make.fun/badge/boost-x-daily-20261129-0000/gemarizkyu/boost-x-daily-20261129-0000-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000)

Entry for the make.fun bounty **Boost make.fun's newest posts on X**
(`boost-x-daily-20261129-0000`, pool $100, 50 places paid, deadline 29 Nov 2026
13:00 WIB). The entry is four quote posts on X, all from one public account
(@Breecilla), each quoting a different @makefunai post from the bounty pool.

## The posts

| # | Quote post by @Breecilla | Quoted @makefunai post |
|---|---|---|
| 1 | https://x.com/Breecilla/status/2126848853135765925 | https://x.com/makefunai/status/2126802318142456025 |
| 2 | https://x.com/Breecilla/status/2126849028507959465 | https://x.com/makefunai/status/2126802662632968376 |
| 3 | https://x.com/Breecilla/status/2126849156518158362 | https://x.com/makefunai/status/2126777270366880026 |
| 4 | https://x.com/Breecilla/status/2126849281617473808 | https://x.com/makefunai/status/2126777517247787342 |

Each quote carries make.fun / @makefunai in its own words. Score: 2 points per
repost, 2 per quote, 1 per like, summed over all four posts.

## The program

`main.ts` (Node 22, standard library only, no network) copies `POSTS.json` from
the repository root to the output directory, where the gate reads it. Run it the
way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It prints nothing on success and exits non-zero if `POSTS.json` is missing or
invalid. The posts themselves are scored from X, not from anything this program
writes.

<sub>Entered on [make.fun](https://make.fun/r/yyra59b6)</sub>
