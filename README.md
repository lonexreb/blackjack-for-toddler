<div align="center">

<img src="public/banner.svg" alt="Card Fun! — Blackjack Learning Game for Kids" width="100%"/>

<br/>
<br/>

![React](https://img.shields.io/badge/React_18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite_6-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)
![Capacitor](https://img.shields.io/badge/Capacitor_6-119EFF?style=for-the-badge&logo=capacitor&logoColor=white)

<br/>

<img src="https://img.shields.io/badge/%F0%9F%8E%AF_Ages-4--8-FF4757?style=for-the-badge" alt="Ages 4-8"/>
<img src="https://img.shields.io/badge/%F0%9F%93%B1_Mobile-First-2ED573?style=for-the-badge" alt="Mobile First"/>
<img src="https://img.shields.io/badge/%F0%9F%94%8A_Sound-Effects-FFA502?style=for-the-badge" alt="Sound Effects"/>
<img src="https://img.shields.io/badge/%E2%AD%90_5-Levels-6c5ce7?style=for-the-badge" alt="5 Levels"/>

---

**Deal cards. Solve puzzles. Earn stars. Level up!**

</div>

<br/>

## Features

- **5 Progressive Levels** — from Number Pals (cards 2-5) to Blackjack Pro (full deck with Aces)
- **4 Mini-Puzzle Types** — number recognition, addition, comparison, and missing number puzzles after every round
- **Star & Badge Rewards** — earn stars for wins, blackjacks, puzzles, and streaks; unlock 6 achievement badges
- **Unlockable Card Backs** — 5 cosmetic themes (Purple, Rainbow, Space, Ocean, Jungle) earned with stars
- **Adaptive Difficulty** — rolling 10-round performance window adjusts hints, puzzle options, and dealer behavior
- **Learn Numbers & Addition** — visual math breakdowns show each card's value with animated `+` and `=` signs
- **Card Flip & Deal Animations** — smooth CSS 3D flip on dealer reveal and slide-in on deal
- **Synthesized Sound Effects** — Web Audio API creates deal taps, hit sounds, flip swooshes, win/lose chimes, and puzzle feedback
- **Haptic Feedback** — gentle vibration on Android devices for every action
- **Confetti & Star Burst Celebrations** — burst effects on wins and correct puzzle answers
- **Persistent Progress** — stars, badges, level, streak, and card back saved to localStorage
- **Mute Toggle** — sound preference remembered between visits
- **Child-Safe** — no gambling language, no real money, just learning fun
- **Installable PWA** — add to home screen on any device
- **iOS Native Ready** — Capacitor config included for App Store deployment

<br/>

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server (accessible on LAN for phone testing)
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

<br/>

## How to Play

1. **Choose a Level** — pick from 5 levels on the home screen
2. **Deal** — tap the deal button to get 2 cards each
3. **Add Up** — watch the visual math show your total
4. **Hit or Stand** — take another card or keep your hand
5. **Solve a Puzzle** — answer a math puzzle for bonus stars
6. **Earn Rewards** — collect stars, unlock badges, and level up!

> **Tip for little ones:** Stay between **17–20** for the best chance to win!

<br/>

## Levels

| Level | Name | Unlock | Deck | Special |
|-------|------|--------|------|---------|
| 1 | Number Pals | Start | 2-5 | Target=15, auto-stand at 12 |
| 2 | Adding Up! | 5 stars | 2-8 | Max 3 cards |
| 3 | Card Explorer | 15 stars | 2-10 | Normal rules with hints |
| 4 | Face Card Fun | 30 stars | Full (no Aces) | J/Q/K = 10 |
| 5 | Blackjack Pro | 50 stars | Full deck | Aces = 11 or 1 |

<br/>

## iOS Deployment

```bash
npx cap add ios       # Generate Xcode project (first time)
npx cap sync ios      # Sync web build into native shell
npx cap open ios      # Open in Xcode to build/run
```

<br/>

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **UI** | React 18 (multi-file component architecture) |
| **Build** | Vite 6 |
| **Styling** | Inline styles + CSS keyframe animations |
| **Sound** | Web Audio API (synthesized, zero external files) |
| **PWA** | Custom service worker + web manifest |
| **Native** | Capacitor 6 (iOS) |
| **Fonts** | Fredoka One + Nunito (Google Fonts) |

<br/>

## Project Structure

```
src/
├── main.jsx                # React entry point
├── App.jsx                 # Screen router + global state
├── constants.js            # Game data, levels, badges, card backs
├── hooks/
│   ├── useSounds.js        # Web Audio synthesized sounds
│   ├── useGameState.js     # Blackjack deal/hit/stand logic
│   └── useProgress.js      # Stars, badges, adaptive difficulty
├── components/
│   ├── CardSprite.jsx      # Playing card with unlockable backs
│   ├── Confetti.jsx        # Win celebration particles
│   ├── StarBurst.jsx       # Puzzle reward animation
│   ├── AddRow.jsx          # Visual addition breakdown
│   ├── SuitGuide.jsx       # Card reference guide
│   └── GlobalStyles.jsx    # CSS keyframes + base styles
└── screens/
    ├── HomeScreen.jsx      # Level select, badges, card backs
    ├── GameScreen.jsx      # Blackjack gameplay
    ├── PuzzleScreen.jsx    # 4 mini-puzzle types
    └── RewardScreen.jsx    # Stars tally + badge reveals
```

<br/>

## Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| 🔴 Red | `#FF4757` | Hearts, bust, losses |
| 🟠 Orange | `#FFA502` | Stars, dealing, highlights |
| 🟢 Green | `#2ED573` | Wins, stand button |
| 🔵 Blue | `#1E90FF` | Player total, info |
| 🟣 Purple | `#6c5ce7` | Card backs, ties |

<br/>

<div align="center">

---

Made with ❤️ for tiny card sharks everywhere.

</div>
