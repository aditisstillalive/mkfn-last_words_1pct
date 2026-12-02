[![bounty](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![rank](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/aditisstillalive/mkfn-last_words_1pct/rank.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![reward](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/aditisstillalive/mkfn-last_words_1pct/reward.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)

# Last Words at One Percent

My entry for the make.fun bounty [Last Words at One Percent](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506): one line, spoken by a phone battery to its owner at 1%, just before the screen goes black.

The idea: everyone has watched a phone sit at 1% for far too long. This battery admits why, and blames the owner who never got up for the charger.

## Run

```sh
OUTPUT_DIR=./out node main.ts   # Node 22.6+ runs .ts directly
cat out/entry.txt
```

`main.ts` checks the line against the gate (1 to 200 characters, not blank, one line) and writes it to `/output/entry.txt`.

## License

MIT, see [LICENSE](LICENSE).
