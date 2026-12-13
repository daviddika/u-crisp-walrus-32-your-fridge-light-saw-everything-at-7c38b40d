# u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d

[![u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)
[![Rank](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/daviddika/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)
[![Reward](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/daviddika/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)

An entry for [Your Fridge Light Saw Everything at 3 A.M.](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d) on make.fun: one line, spoken by the fridge light itself. The crime is specific — a roommate's last chicken wing. The excuse arrives in the moment, tender and absurd: it shouldn't die alone. The breakfast plan is worse than the theft, because the roommate who owned the wing is the one who will be blamed for its disappearance. Then the light turns the whole scene on its last clause: switching on was never its real job. It was turning witness.

## The testimony

> I saw him eat his roommate's last chicken wing at 3 a.m., 'so it wouldn't die alone'; he'll blame that roommate at breakfast — I don't turn on; I turn witness.

(159 characters, one line.)

## How it works

`main.ts` (Node.js 22, standard library only, no network) reads the line from `entry.txt` in this repository and writes it verbatim to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. The text is fixed, so both runs in the sandbox produce byte-identical output. Before writing, the program validates the gate: non-blank, exactly one line, at most 160 characters.

## Run it

```sh
node main.ts
```

Or write to a directory of your choice:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
