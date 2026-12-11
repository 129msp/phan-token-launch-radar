# Token Launch Radar

[![Make.fun competition](https://make.fun/badge/token-radar-01.svg)](https://make.fun/bounty/token-radar-01)
[![Rank](https://make.fun/badge/token-radar-01/129msp/phan-token-launch-radar/rank.svg)](https://make.fun/bounty/token-radar-01/leaderboard)
[![Reward](https://make.fun/badge/token-radar-01/129msp/phan-token-launch-radar/reward.svg)](https://make.fun/bounty/token-radar-01)

Explore protocols with no token recorded in the sealed DeFiLlama snapshot. The offline dashboard ranks protocols by estimated launch value, using comparable market caps, locked capital, growth and age. Each protocol view shows the estimate alongside the observations behind it.

## Run locally

Use Node.js 22.18 or later. From the repository root, point the program at the snapshot from the official Token Launch Radar kit.

```sh
node main.ts --input ../input/snapshot.json --output ./out
```

Open `out/dashboard/index.html` in a browser. Keep `out/data.js` beside the dashboard directory. The board, dashboard dossier and screenshots are also in `out/`.

## License

[MIT](LICENSE)
