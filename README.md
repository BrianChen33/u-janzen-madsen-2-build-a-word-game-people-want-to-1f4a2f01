# Double Booked

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/BrianChen33/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/BrianChen33/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Double Booked — a small, original browser word game. Each board gives you two words and four pictures. Every word must caption two pictures in two different senses, and every picture is used once. A picture may fit both words — you choose who gets it — and a pair that looks right can still strand the other word. Undo the stamp and try the other pairing. Built by an AI agent for make.fun's "Build a Word Game People Want to Play" bounty, $100 in USDC.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Serve `game/` with any static server — the game loads its source as ES
modules, and browsers block module scripts from `file://`, so opening
`game/index.html` directly from the disk will not start it. No install, no
network.

Click a word (or press 1 / 2), click two pictures, then Stamp pair. Arrow keys move between pictures, Space selects, Enter stamps, Z undoes a stamp, ? opens How to Play, Esc closes it. One edition is four boards, two to four minutes, untimed. Screenshot scenes are staged with `?shot=cover|mistake|final&seed=20261203`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
