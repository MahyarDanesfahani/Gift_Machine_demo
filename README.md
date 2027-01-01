# Gift Machine — multilingual claw game

A browser-based 3D toy claw machine built with Three.js and cannon-es.

## Run locally

Serve this folder with any static web server (ES modules require HTTP/HTTPS):

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in a modern browser. The Three.js and cannon-es modules are loaded from jsDelivr, and fonts are loaded from Google Fonts, so an internet connection is needed for the full 3D experience and typography.

## Included features

- Persian, English, and Arabic interface with automatic RTL/LTR layout.
- Age selection from 3 to 15, with age-filtered toys and age-banded general-knowledge questions.
- Five quiz questions per session; each correct answer awards 10 coins.
- Toy selection is limited by age, play preference, and the coin balance. The selected toy's coin cost is charged only after a successful win.
- Claw success probability and available attempts become more challenging as the selected age increases. Running out of attempts produces a loss state.
- 23 toy choices, including building blocks, puzzles, a robot, a ball, an art kit, a memory game, a science set, and a strategy game.
- Keyboard, pointer, touch, and auto-aim claw controls; a simplified attempt mode is provided if WebGL is unavailable.

## Notes

The coin economy and toy prices are demo game values, not a payment system. Coins are held in browser memory for the current play session and are not saved to a server or account. The toy catalog uses illustrative 3D models; it is not a live store inventory.
