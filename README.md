<div align="center">

# 🃏 Card Fun! — Blackjack for Toddlers

### A colorful, toddler-friendly Blackjack game that teaches young children numbers, addition, and basic card concepts.

<br/>

![React](https://img.shields.io/badge/React_18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite_6-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)
![Capacitor](https://img.shields.io/badge/Capacitor_6-119EFF?style=for-the-badge&logo=capacitor&logoColor=white)

<br/>

<img src="https://img.shields.io/badge/%F0%9F%8E%AF_Ages-2--6-FF4757?style=for-the-badge" alt="Ages 2-6"/>
<img src="https://img.shields.io/badge/%F0%9F%93%B1_Mobile-First-2ED573?style=for-the-badge" alt="Mobile First"/>
<img src="https://img.shields.io/badge/%F0%9F%94%8A_Sound-Effects-FFA502?style=for-the-badge" alt="Sound Effects"/>

---

**Deal cards. Add numbers. Beat the dealer. Celebrate with confetti!**

</div>

<br/>

## Features

- **Learn Numbers & Addition** — visual math breakdowns show each card's value with animated `+` and `=` signs
- **Card Flip & Deal Animations** — smooth CSS 3D flip on dealer reveal and slide-in on deal
- **Synthesized Sound Effects** — Web Audio API creates deal taps, hit sounds, flip swooshes, win chimes, and loss tones (no audio files needed)
- **Haptic Feedback** — gentle vibration on Android devices for every action
- **Confetti Celebrations** — burst of colorful confetti on every win
- **Persistent Scores** — win/loss record saved to localStorage across sessions
- **Mute Toggle** — sound preference remembered between visits
- **Suit Guide** — toggleable reference card teaching Hearts, Diamonds, Clubs, and Spades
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

1. **Deal** — tap the deal button to get 2 cards each
2. **Add Up** — watch the visual math show your total
3. **Hit or Stand** — take another card or keep your hand
4. **Beat the Dealer** — get closer to 21 without going over!

> **Tip for little ones:** Stay between **17–20** for the best chance to win!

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
| **UI** | React 18 (single-file component) |
| **Build** | Vite 6 |
| **Styling** | Inline styles + CSS keyframe animations |
| **Sound** | Web Audio API (synthesized, zero external files) |
| **PWA** | Custom service worker + web manifest |
| **Native** | Capacitor 6 (iOS) |
| **Fonts** | Fredoka One + Nunito (Google Fonts) |

<br/>

## Project Structure

```
blackjack-for-toddler/
├── src/
│   ├── App.jsx          # Entire game — logic, UI, animations, sounds
│   └── main.jsx         # React entry point
├── public/
│   ├── sw.js            # Service worker (offline support)
│   ├── manifest.json    # PWA manifest
│   └── icon-*.png       # App icons
├── index.html           # Entry HTML with PWA meta tags
├── vite.config.js       # Vite config
└── capacitor.config.ts  # iOS native config
```

<br/>

## Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| 🔴 Red | `#FF4757` | Hearts, bust, losses |
| 🟠 Orange | `#FFA502` | Diamonds, dealing, highlights |
| 🟢 Green | `#2ED573` | Wins, stand button |
| 🔵 Blue | `#1E90FF` | Player total, info |
| 🟣 Purple | `#6c5ce7` | Card backs, ties |

<br/>

<div align="center">

---

Made with ❤️ for tiny card sharks everywhere.

</div>
