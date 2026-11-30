# Cutest Dog Picture Showdown

[![make.fun bounty](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![Rank](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/HasanAsgap/cutest-dog-picture/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![Reward](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/HasanAsgap/cutest-dog-picture/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)

One AI-generated picture of a cute dog, entered in the
[Cutest Dog Picture Showdown](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
on [make.fun](https://make.fun) — the most charming dog portrait takes the $2 reward.

## The picture

A golden retriever puppy, head tilted curiously to one side, huge dark eyes
looking straight at the camera, soft fluffy golden fur, a tiny daisy tucked
behind one ear, warm golden-hour sunlight and a soft blurred garden behind
it. Generated fresh for this entry with an image model, then resized to
683×1024 px (875,272 bytes) so it fits the gate: a whole PNG, at most
1 MiB and 1024×1024 px.

## How it works

`main.ts` (Node 22, standard library only) copies `entry.png` from the
repository root to `$MAKEFUN_OUTPUT_DIR/entry.png`, where the house gate
reads it. Before copying it checks the file is a whole PNG, at most
1,048,576 bytes and at most 1024×1024 pixels (width and height read straight
from the PNG header). Two runs write byte-identical output.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `entry.png` — the dog picture (683×1024 px, PNG)
- `main.ts` — the entrypoint
- `LICENSE` — MIT
