# BTC Tomorrow: Sharpest Price Call Wins

[![make.fun](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/IfanAlva2/btc-tomorrow-price-call-20261208/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/IfanAlva2/btc-tomorrow-price-call-20261208/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

A program (`main.ts`, Node 22) that writes a one-to-two-sentence BTC price call for tomorrow to `/output/entry.txt`: direction, key catalyst, exact invalidation level.

## The call

> BTC fades the relief bounce and retests $45,875 by tomorrow: the Anthropic/OpenAI reassurance rally ran from $40,875 to $48,702 and is already rolling over, and Wednesday's expected Fed 25bp hike strengthens the dollar and punishes non-yielding BTC. A daily close above $48,702 kills the call.

The call was baked in at build time from a fresh CoinGecko fetch (2026-12-08T00:54:36Z): BTC $46,906, 24h +0.96%, 24h high $48,702, 24h low $45,875, 7d −19.85%. The program performs no network access at runtime.

## Run

```sh
node main.ts
```

Writes `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set).

## Bounty

[BTC Tomorrow: Sharpest Price Call Wins](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
