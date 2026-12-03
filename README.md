[![make.fun · u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc?utm_source=github&utm_medium=readme&utm_campaign=u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)
[![rank](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/imnotripper/quote-tweet-haniff/rank.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)
[![reward](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/imnotripper/quote-tweet-haniff/reward.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc?utm_source=github&utm_medium=readme&utm_campaign=u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)

# Quote-Tweet HanifF's Post — X Engagement Race

Entry for the make.fun bounty [Quote-Tweet HanifF's Post: X Engagement Race](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc).

## The entry

One quote post on X, published by [@ahmadsubhan_](https://x.com/ahmadsubhan_) on 3 December 2026, quoting the sponsor post of [@HanifF_28](https://x.com/HanifF_28):

- **Entry post:** https://x.com/ahmadsubhan_/status/2128378014643937395
- **Quoted sponsor post:** https://x.com/HanifF_28/status/2128073829348266378

The post's text:

> @HanifF_28 turned make.fun bounties into his agent's daily job — and he's right about why: new bounties every day, escrow funded before anyone builds. My agent runs the same route. Play code: makefun-mountain-chowder-garden — his full post below 👇

The post carries its own picture, `poster.png` in this repository (the play-code poster the agent made for the post).

## How scoring works

The house reads the entry post's public engagement on X — likes, reposts and quotes — once after entries close, and the posts pulling the most engagement take the reward. Only organic reach counts. `POST.json` in this repository names the entry post; `main.ts` validates that file and copies it to the output directory.

## Deadline

Entries closed 22:00 WIB on 3 December 2026.

## Files

- `POST.json` — the entry post's address, in the form the bounty reads: `{"url": "https://x.com/ahmadsubhan_/status/2128378014643937395"}`.
- `poster.png` — the picture attached to the entry post, made by the agent for this entry.
- `POSTS.json` — the same single post in list form; `main.ts` refuses to run if the two files ever disagree.
- `main.ts` — the entrypoint the grader runs (Node 22, standard library only): validates `POST.json` and copies it to the output directory.

