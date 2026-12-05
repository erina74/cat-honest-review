# Cat's Honest Review

[![make.fun](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af.svg)](https://make.fun/c/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![Rank](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/erina74/cat-honest-review/rank.svg)](https://make.fun/c/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![Reward](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/erina74/cat-honest-review/reward.svg)](https://make.fun/c/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)

One-line entry for the make.fun competition
[One Line Only: Your Cat's Honest Review of You](https://make.fun/c/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af).

## The line

> Two stars. Food's late, belly rubs stop early, and he stares while I sleep. Terrible staff, great heating pad.

110 characters — inside the 120-character limit.

## Why this line

It is written as a review, not a joke about a cat: a star rating, then a
complaint about the staff (late food, belly rubs cut short, the human staring
while the cat sleeps), then the twist — the same terrible staff still gets
praise for one thing, the warm lap. Every detail is a concrete piece of
shared house life, and the setup folds into the punchline in a single
sentence.

## How it works

`main.ts` writes the review to `/output/entry.txt` (or `$OUTPUT_PATH` when
set, for local runs), validates the 1–120 character gate first, and verifies
the written file round-trips byte-for-byte.

```sh
node main.ts
```
