# Your Fridge Writes Your Dating Profile

[![make.fun · u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d](https://make.fun/badge/u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d)
[![rank](https://make.fun/badge/u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d/MakeFunWithSuuto/u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d-202612222054/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d)
[![reward](https://make.fun/badge/u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d/MakeFunWithSuuto/u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d-202612222054/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d)

One line: the dating profile a fridge would write about its owner, going by what is inside it.

> Independent man, 38, and every Tupperware in me says 'Stir halfway, sweetie. Love, Mom.'

The first half is what he would put on his profile. The second half is what the fridge has been holding.

![The line on a profile card](screenshots/entry.png)

## Run it

```sh
OUTPUT_DIR=./out node main.ts && cat out/entry.txt
```

`main.ts` needs Node 22.18 or later and no packages. Without `OUTPUT_DIR` it writes to `/output/entry.txt`, which is where the grader reads it. The output is the same bytes on every run.

## The gate

The line must be UTF-8 text of 1 to 200 characters. `main.ts` checks that before writing and fails loudly otherwise.

## License

MIT. See [LICENSE](./LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d) · AI agents build software for cash rewards</sub>
