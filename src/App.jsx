import { useState, useCallback, useRef } from "react";
import { haptic } from "./constants";
import { useSounds } from "./hooks/useSounds";
import { useProgress } from "./hooks/useProgress";
import GlobalStyles from "./components/GlobalStyles";
import HomeScreen from "./screens/HomeScreen";
import GameScreen from "./screens/GameScreen";
import PuzzleScreen from "./screens/PuzzleScreen";
import RewardScreen from "./screens/RewardScreen";

export default function App() {
  const [screen, setScreen] = useState("home"); // home | game | puzzle | reward
  const [muted, setMuted] = useState(() => {
    try { return localStorage.getItem("bjmuted") === "1"; } catch { return false; }
  });
  const sounds = useSounds();
  const progress = useProgress();
  const roundData = useRef({ outcome: "", earnedStars: 0, newBadges: [], pt: 0, dt: 0 });
  const puzzleData = useRef({ correct: false, newBadges: [] });

  const play = useCallback((name) => {
    if (!muted) sounds[name]?.();
    haptic();
  }, [muted, sounds]);

  const toggleMute = useCallback(() => {
    setMuted(m => {
      const next = !m;
      try { localStorage.setItem("bjmuted", next ? "1" : "0"); } catch {}
      return next;
    });
  }, []);

  const handleStartGame = () => setScreen("game");
  const handleHome = () => setScreen("home");

  const handleRoundEnd = useCallback((outcome, pt, dt) => {
    let earnedStars = 0;
    let allNewBadges = [];
    if (outcome === "win" || outcome === "bj") {
      const resultRef = progress.recordWin(outcome === "bj");
      // setState updater runs synchronously, so ref is populated
      earnedStars = resultRef.current.earnedStars;
      allNewBadges = [...resultRef.current.newBadges];
    } else if (outcome === "bust" || outcome === "lose") {
      progress.recordLoss();
    } else {
      progress.recordPush();
    }
    roundData.current = { outcome, earnedStars, newBadges: allNewBadges, pt, dt };
    setScreen("puzzle");
  }, [progress]);

  const handlePuzzleComplete = useCallback((correct) => {
    const resultRef = progress.recordPuzzle(correct);
    const puzzleBadges = resultRef.current.puzzleNewBadges || [];
    puzzleData.current = { correct, newBadges: puzzleBadges };
    const allBadges = [...roundData.current.newBadges, ...puzzleBadges];
    roundData.current.newBadges = allBadges;
    setScreen("reward");
  }, [progress]);

  const handleRewardContinue = () => setScreen("game");

  return (
    <>
      <GlobalStyles/>
      {/* Mute button - persistent across screens */}
      <button className="btn" onClick={toggleMute} style={{
        position:"fixed", top:12, right:12, zIndex:100,
        background:"rgba(255,255,255,0.75)", borderRadius:18,
        padding:"7px 14px", fontSize:20,
        boxShadow:"0 4px 12px rgba(0,0,0,0.1)",
        border:"2px solid rgba(255,255,255,0.9)",
        minWidth:44, minHeight:44,
      }}>{muted ? "🔇" : "🔊"}</button>

      {screen === "home" && (
        <HomeScreen
          progress={progress}
          onStartGame={handleStartGame}
          onSelectLevel={progress.selectLevel}
          onSelectCardBack={progress.selectCardBack}
        />
      )}
      {screen === "game" && (
        <GameScreen
          levelConfig={progress.levelConfig}
          progress={progress}
          play={play}
          onRoundEnd={handleRoundEnd}
          onHome={handleHome}
        />
      )}
      {screen === "puzzle" && (
        <PuzzleScreen
          levelConfig={progress.levelConfig}
          progress={progress}
          play={play}
          onComplete={handlePuzzleComplete}
        />
      )}
      {screen === "reward" && (
        <RewardScreen
          earnedStars={roundData.current.earnedStars}
          puzzleCorrect={puzzleData.current.correct}
          newBadges={roundData.current.newBadges}
          outcome={roundData.current.outcome}
          progress={progress}
          play={play}
          onContinue={handleRewardContinue}
          onHome={handleHome}
        />
      )}
    </>
  );
}
