import { useState, useCallback, useEffect, useRef } from "react";
import { LEVELS, BADGES, CARD_BACKS } from "../constants";

const STORAGE_KEY = "bjprogress";
const OLD_KEY = "bjscore";

function defaultState() {
  return {
    version: 1,
    level: 1, stars: 0,
    badges: [],
    cardBack: "purple",
    streak: 0, bestStreak: 0,
    totalWins: 0, totalLosses: 0,
    totalPuzzlesCorrect: 0, totalPuzzlesAttempted: 0,
    recentResults: [],
    unlockedLevels: [1],
    unlockedCardBacks: ["purple"],
  };
}

function migrate() {
  try {
    const existing = localStorage.getItem(STORAGE_KEY);
    if (existing) return JSON.parse(existing);
    const old = localStorage.getItem(OLD_KEY);
    if (old) {
      const { w = 0, l = 0 } = JSON.parse(old);
      const state = defaultState();
      state.totalWins = w;
      state.totalLosses = l;
      state.stars = w;
      for (const lv of LEVELS) {
        if (state.stars >= lv.starsToUnlock && !state.unlockedLevels.includes(lv.id)) {
          state.unlockedLevels.push(lv.id);
        }
      }
      for (const b of BADGES) {
        if (b.condition(state) && !state.badges.includes(b.id)) {
          state.badges.push(b.id);
        }
      }
      for (const cb of CARD_BACKS) {
        if (state.stars >= cb.starsNeeded && !state.unlockedCardBacks.includes(cb.id)) {
          state.unlockedCardBacks.push(cb.id);
        }
      }
      return state;
    }
  } catch {}
  return defaultState();
}

function checkUnlocks(s) {
  const newBadges = [];
  for (const b of BADGES) {
    if (b.condition(s) && !s.badges.includes(b.id)) {
      s.badges = [...s.badges, b.id];
      newBadges.push(b.id);
    }
  }
  for (const lv of LEVELS) {
    if (s.stars >= lv.starsToUnlock && !s.unlockedLevels.includes(lv.id)) {
      s.unlockedLevels = [...s.unlockedLevels, lv.id];
    }
  }
  for (const cb of CARD_BACKS) {
    if (s.stars >= cb.starsNeeded && !s.unlockedCardBacks.includes(cb.id)) {
      s.unlockedCardBacks = [...s.unlockedCardBacks, cb.id];
    }
  }
  return newBadges;
}

export function useProgress() {
  const [state, setState] = useState(migrate);
  const lastResult = useRef({ earnedStars: 0, newBadges: [] });

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }, [state]);

  const recordWin = useCallback((isBlackjack = false) => {
    let earnedStars = isBlackjack ? 2 : 1;
    let newBadges = [];
    setState(prev => {
      const s = { ...prev };
      s.streak += 1;
      s.bestStreak = Math.max(s.bestStreak, s.streak);
      s.totalWins += 1;
      if (s.streak === 3 || s.streak === 5 || s.streak === 10) earnedStars += 1;
      s.stars += earnedStars;
      s.recentResults = [...s.recentResults.slice(-9), { won: true, puzzleCorrect: null }];
      newBadges = checkUnlocks(s);
      lastResult.current = { earnedStars, newBadges };
      return s;
    });
    // Return ref-based getter since setState is async
    return lastResult;
  }, []);

  const recordLoss = useCallback(() => {
    setState(prev => {
      const s = { ...prev };
      s.streak = 0;
      s.totalLosses += 1;
      s.recentResults = [...s.recentResults.slice(-9), { won: false, puzzleCorrect: null }];
      checkUnlocks(s);
      return s;
    });
  }, []);

  const recordPush = useCallback(() => {
    setState(prev => {
      const s = { ...prev };
      s.recentResults = [...s.recentResults.slice(-9), { won: false, puzzleCorrect: null }];
      return s;
    });
  }, []);

  const recordPuzzle = useCallback((correct) => {
    let newBadges = [];
    setState(prev => {
      const s = { ...prev };
      s.totalPuzzlesAttempted += 1;
      if (correct) {
        s.totalPuzzlesCorrect += 1;
        s.stars += 1;
      }
      if (s.recentResults.length > 0) {
        const last = { ...s.recentResults[s.recentResults.length - 1] };
        last.puzzleCorrect = correct;
        s.recentResults = [...s.recentResults.slice(0, -1), last];
      }
      newBadges = checkUnlocks(s);
      lastResult.current = { ...lastResult.current, puzzleNewBadges: newBadges };
      return s;
    });
    return lastResult;
  }, []);

  const selectLevel = useCallback((n) => {
    setState(prev => ({ ...prev, level: n }));
  }, []);

  const selectCardBack = useCallback((id) => {
    setState(prev => ({ ...prev, cardBack: id }));
  }, []);

  const getAdaptiveHints = useCallback(() => {
    const recent = state.recentResults.slice(-10);
    if (recent.length < 3) return { showHints: true, puzzleOptionCount: 3, dealerBias: 0.1 };
    const wins = recent.filter(r => r.won).length;
    const puzzles = recent.filter(r => r.puzzleCorrect === true).length;
    const combined = (wins + puzzles) / (recent.length * 2);
    if (combined >= 0.8) return { showHints: false, puzzleOptionCount: 4, dealerBias: 0 };
    if (combined <= 0.3) return { showHints: true, puzzleOptionCount: 2, dealerBias: 0.2 };
    return { showHints: false, puzzleOptionCount: 3, dealerBias: 0 };
  }, [state.recentResults]);

  const levelConfig = LEVELS.find(l => l.id === state.level) || LEVELS[0];

  return {
    ...state, levelConfig,
    recordWin, recordLoss, recordPush,
    recordPuzzle, selectLevel, selectCardBack,
    getAdaptiveHints,
  };
}
