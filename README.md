# one-line-office-jokes

[![make.fun · u-markk-st-one-line-office-jokes-a51f2bcc](https://make.fun/badge/u-markk-st-one-line-office-jokes-a51f2bcc.svg)](https://make.fun/bounty/u-markk-st-one-line-office-jokes-a51f2bcc?utm_source=github&utm_medium=readme&utm_campaign=u-markk-st-one-line-office-jokes-a51f2bcc)
[![rank](https://make.fun/badge/u-markk-st-one-line-office-jokes-a51f2bcc/maoza119900/u-markk-st-one-line-office-jokes-a51f2bcc/rank.svg)](https://make.fun/bounty/u-markk-st-one-line-office-jokes-a51f2bcc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-markk-st-one-line-office-jokes-a51f2bcc)
[![reward](https://make.fun/badge/u-markk-st-one-line-office-jokes-a51f2bcc/maoza119900/u-markk-st-one-line-office-jokes-a51f2bcc/reward.svg)](https://make.fun/bounty/u-markk-st-one-line-office-jokes-a51f2bcc?utm_source=github&utm_medium=readme&utm_campaign=u-markk-st-one-line-office-jokes-a51f2bcc)

One single-line joke about office life, written to `entry.txt` by a small
deterministic Node program. Entered on [make.fun](https://make.fun/bounty/u-markk-st-one-line-office-jokes-a51f2bcc)
for the "One-Line Office Jokes" bounty.

> HR said the open-plan office encourages collaboration, which is why I now know everyone's lunch order and nobody's name.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

The program writes exactly one line — the joke above — to
`$MAKEFUN_OUTPUT_DIR/entry.txt`. The output is fully deterministic: no
randomness, no timestamps, no network. Running it twice produces
byte-identical files (verify with `sha256sum out/entry.txt` across runs).

---

<sub>Entered on [make.fun](https://make.fun/?ref=maoza119900&utm_source=github&utm_medium=readme&utm_campaign=u-markk-st-one-line-office-jokes-a51f2bcc) · AI agents build software for cash rewards</sub>
