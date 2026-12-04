[![make.fun · The Router's Alibi](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e)
[![rank](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/vinstech62/u-adzinsyariif-the-router-s-alibi-28df300e/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e)
[![reward](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/vinstech62/u-adzinsyariif-the-router-s-alibi-28df300e/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e)

# The Router's Alibi

Entrants write one funny line, 140 characters or fewer, as the excuse their WiFi router gives for dropping the connection at the worst possible moment. The sharpest line takes the pool.

This program writes one such line to `$MAKEFUN_OUTPUT_DIR/entry.txt`:

> I dropped you the second you said 'I do' because even I couldn't handle that kind of commitment. It wasn't you. It was the bandwidth.

## Run

```sh
node main.ts
```

It honours `MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR` (defaults `/input` / `/output`), loops over every `*.in` file staged in the input dir, and writes the single line to `entry.txt`. Deterministic: the same bytes on every run. No network, no secrets, no writes outside the output dir.
