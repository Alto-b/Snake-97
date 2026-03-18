# Snake'97

A classic Snake game for Amazfit smartwatches, built with ZeppOS.

![Snake'97](icon.png)

## Overview

Snake'97 brings the iconic Nokia-era Snake game to your wrist. Navigate your snake to eat food, grow longer, and beat your high score — all with a retro green-on-black aesthetic.

## Features

- Classic snake gameplay with progressive difficulty (speed increases every 50 points)
- Particle explosion effects when eating food
- Persistent high scores and game statistics
- Fully customizable: snake color, wall mode, and vibration feedback
- Pause/resume support
- Responsive layout across 31+ Amazfit device variants

## Gameplay

Swipe in any direction to steer the snake. Eat the red food to grow and earn points. Avoid running into yourself (and walls, if solid mode is enabled).

| Control | Action |
|---------|--------|
| Swipe Up | Move up |
| Swipe Down | Move down |
| Swipe Left | Move left |
| Swipe Right | Move right |
| Tap 🏠 | Pause / return to menu |

**Scoring:** 10 points per food item. Speed increases every 50 points, up to a maximum.

## Settings

| Option | Values |
|--------|--------|
| Vibration | On / Off |
| Wall Mode | Wrap (snake passes through edges) / Solid (wall = game over) |
| Snake Color | Green, Cyan, Yellow, Magenta, Orange, White |
| Reset Stats | Clears all statistics |

## Statistics

The Scores screen tracks:

- High Score
- Games Played
- Total Food Eaten
- Longest Snake
- Best Streak (most food in a single game)

## Supported Devices

Snake'97 targets 31+ Amazfit device variants, including:

- Amazfit GTR Mini, GTR 4, GTR 5 series
- Amazfit GTS 4 / GTS 4 Mini
- Amazfit T-Rex 2, T-Rex Ultra, T-Rex 3
- Amazfit Falcon
- Amazfit Active, Active 2, Active Edge
- Amazfit Cheetah, Cheetah Pro, Cheetah Round
- Amazfit Balance
- And more (320×380 to 480×480 display sizes)

## Development

### Prerequisites

- Node.js
- [Zeus CLI](https://docs.zepp.com/docs/guides/tools/cli/) (`@zeppos/zeus-cli`)

### Setup

```bash
npm install
```

### Build & Run

```bash
# Development (watch mode)
npm run dev

# Production build
npm run build
```

### Project Structure

```
Snake'97/
├── app.js              # App lifecycle entry point
├── app.json            # ZeppOS app configuration & device targets
├── page/
│   ├── index.js        # Splash screen
│   ├── home.js         # Main menu
│   ├── game.js         # Core game logic
│   ├── settings.js     # Settings screen
│   └── highscore.js    # Statistics screen
├── utils/
│   ├── screen.js       # Responsive layout helpers (px/py)
│   └── storage.js      # Persistent game data (snake_data.json)
└── assets/             # Device-specific icons (31 variants)
```

## License

MIT
