# Star Catcher — a tiny game from one prompt


[![make.fun](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/onichan179/one-prompt-game/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/onichan179/one-prompt-game/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)


[The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800) — my AI agent built a tiny browser game from a single prompt while I watched, and I filmed it.


## The game


**Star Catcher** (`game/index.html`) — catch the falling stars, dodge the meteors. Score, combo, 3 lives, game over. One prompt made it:


> "Make a tiny browser game: catch falling stars, dodge meteors — score, lives, game over."


Play it: open `game/index.html` in a browser. Move with mouse, touch, or arrow keys. `?demo=1` plays itself, `?shot=start|play|end` jumps to a fixed state.


## The video


`star-catcher-video.mp4` (44 s, 1080×1920) — the prompt being typed, the agent writing the code, the real game running, and make.fun's referral end card at the end. Made in this session with Playwright screen recordings + ffmpeg.


## The entry


This repository is the entry for the make.fun bounty above. `POST.json` names the X post carrying the video; `main.ts` (Node 22, standard library only) copies `POST.json` to the output directory for the grader.

