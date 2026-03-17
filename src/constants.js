export const SUITS = {
  "♥": { color: "#FF4757", name: "Hearts", bg: "#fff0f1", emoji: "❤️" },
  "♦": { color: "#FF6B35", name: "Diamonds", bg: "#fff4f0", emoji: "🔶" },
  "♣": { color: "#2d3436", name: "Clubs", bg: "#f0f0f0", emoji: "🌿" },
  "♠": { color: "#2d3436", name: "Spades", bg: "#f0f0f0", emoji: "🖤" },
};

export const RANKS = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];
export const VALS  = {A:11,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,10:10,J:10,Q:10,K:10};

export const RESULTS = {
  win:  { emoji:"🎉", msg:"You WIN! Amazing job!", color:"#00b894", bg:"#d4fde4" },
  bust: { emoji:"😬", msg:"Oops! Over 21! Bust!", color:"#FF4757", bg:"#ffe0e3" },
  lose: { emoji:"😮", msg:"Dealer wins this time!", color:"#e17055", bg:"#ffe8e0" },
  push: { emoji:"🤝", msg:"It's a tie! Good game!", color:"#6c5ce7", bg:"#ede7ff" },
  bj:   { emoji:"🌟", msg:"BLACKJACK! Super amazing!", color:"#FFA502", bg:"#fff3d4" },
};

export const LEVELS = [
  {
    id: 1, name: "Number Pals", starsToUnlock: 0,
    ranks: ["2","3","4","5"], target: 15, autoStandAt: 12,
    maxCards: 5, puzzleTypes: ["which_number"],
    description: "Learn small numbers!",
  },
  {
    id: 2, name: "Adding Up!", starsToUnlock: 5,
    ranks: ["2","3","4","5","6","7","8"], target: 21, autoStandAt: null,
    maxCards: 3, puzzleTypes: ["which_number", "add_em_up"],
    description: "Practice adding cards!",
  },
  {
    id: 3, name: "Card Explorer", starsToUnlock: 15,
    ranks: ["2","3","4","5","6","7","8","9","10"], target: 21, autoStandAt: null,
    maxCards: 5, puzzleTypes: ["which_number", "add_em_up", "bigger_smaller"],
    description: "Explore bigger numbers!",
  },
  {
    id: 4, name: "Face Card Fun", starsToUnlock: 30,
    ranks: ["2","3","4","5","6","7","8","9","10","J","Q","K"], target: 21, autoStandAt: null,
    maxCards: 5, puzzleTypes: ["which_number", "add_em_up", "bigger_smaller", "missing_number"],
    description: "Meet the royals!",
  },
  {
    id: 5, name: "Blackjack Pro", starsToUnlock: 50,
    ranks: RANKS, target: 21, autoStandAt: null,
    maxCards: 5, puzzleTypes: ["which_number", "add_em_up", "bigger_smaller", "missing_number"],
    description: "Full deck with Aces!",
  },
];

export const BADGES = [
  { id: "first_win",   name: "First Win",   icon: "🏆", condition: (s) => s.totalWins >= 1 },
  { id: "puzzle_whiz", name: "Puzzle Whiz", icon: "🧠", condition: (s) => s.totalPuzzlesCorrect >= 10 },
  { id: "hot_streak",  name: "Hot Streak",  icon: "🔥", condition: (s) => s.bestStreak >= 5 },
  { id: "level_up",    name: "Level Up!",   icon: "🚀", condition: (s) => s.level >= 2 },
  { id: "math_star",   name: "Math Star",   icon: "⭐", condition: (s) => s.totalPuzzlesCorrect >= 25 },
  { id: "card_master", name: "Card Master", icon: "👑", condition: (s) => s.totalWins >= 50 },
];

export const CARD_BACKS = [
  { id: "purple",  name: "Purple",  starsNeeded: 0,  gradient: "linear-gradient(135deg,#6c5ce7,#a29bfe)" },
  { id: "rainbow", name: "Rainbow", starsNeeded: 10, gradient: "linear-gradient(135deg,#FF4757,#FFA502,#2ED573,#1E90FF)" },
  { id: "space",   name: "Space",   starsNeeded: 25, gradient: "linear-gradient(135deg,#0c0c1d,#1a1a4e)" },
  { id: "ocean",   name: "Ocean",   starsNeeded: 40, gradient: "linear-gradient(135deg,#0077b6,#48cae4)" },
  { id: "jungle",  name: "Jungle",  starsNeeded: 60, gradient: "linear-gradient(135deg,#2d6a4f,#95d5b2)" },
];

export const SUB_TIERS = ["bronze", "silver", "gold"];

export function freshDeck(allowedRanks = RANKS) {
  const d = [];
  for (const s of Object.keys(SUITS))
    for (const r of allowedRanks)
      d.push({ suit: s, rank: r, value: VALS[r] });
  return d.sort(() => Math.random() - 0.5);
}

export function total(hand) {
  let t = hand.reduce((s,c)=>s+c.value,0);
  let aces = hand.filter(c=>c.rank==="A").length;
  while (t > 21 && aces-- > 0) t -= 10;
  return t;
}

export function haptic() { try { navigator.vibrate?.(15); } catch {} }
