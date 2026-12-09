# ETH Tomorrow: Sharpest Price Call Wins

[![make.fun](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/competitions/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/veneraxyz/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4-entry-v1/rank.svg)](https://make.fun/competitions/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/veneraxyz/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4-entry-v1/reward.svg)](https://make.fun/competitions/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

A sharp, unhedged ETH price call for tomorrow: losing the $1,407 low, then breaking $1,400 and flushing leveraged longs to $1,350, the measured move of the $1,464-$1,407 range and a 5.6% drop from $1,430, invalid on a 1-hour close above $1,465. The program writes the call (1-2 sentences, 1-240 characters) to `entry.txt` in the output directory.

## How to run

```sh
MAKEFUN_OUTPUT_DIR=/output node --experimental-strip-types main.ts
```

`main.ts` is plain TypeScript with JavaScript-compatible syntax and uses only the Node.js standard library. It reads the output directory from `process.env.MAKEFUN_OUTPUT_DIR` (falling back to `/output`), creates it recursively, and writes `entry.txt` with no trailing newline.
