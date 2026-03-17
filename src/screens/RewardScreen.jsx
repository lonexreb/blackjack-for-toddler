import { useState, useEffect } from "react";
import { BADGES, LEVELS } from "../constants";
import Confetti from "../components/Confetti";
import StarBurst from "../components/StarBurst";

export default function RewardScreen({ earnedStars, puzzleCorrect, newBadges = [], outcome, progress, play, onContinue, onHome }) {
  const [showBadge, setShowBadge] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [starBurst, setStarBurst] = useState(false);

  const isWin = outcome === "win" || outcome === "bj";

  useEffect(() => {
    if (earnedStars > 0) {
      setStarBurst(true);
      setTimeout(() => setStarBurst(false), 1500);
    }
    if (newBadges.length > 0) {
      setTimeout(() => {
        setShowBadge(true);
        setConfetti(true);
        play("badgeEarned");
        setTimeout(() => setConfetti(false), 3200);
      }, 800);
    }
  }, []);

  // Check if a new level was unlocked
  const newLevel = LEVELS.find(lv =>
    progress.unlockedLevels.includes(lv.id) &&
    lv.starsToUnlock > 0 &&
    progress.stars >= lv.starsToUnlock &&
    progress.stars - earnedStars - (puzzleCorrect ? 1 : 0) < lv.starsToUnlock
  );

  return (
    <>
      <Confetti on={confetti}/>
      <StarBurst on={starBurst}/>
      <div style={{
        minHeight:"100vh",
        background:"linear-gradient(150deg,#ffecd2 0%,#fcb69f 45%,#a1c4fd 100%)",
        fontFamily:"Nunito,sans-serif",
        padding:"14px 10px 30px",
        display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
      }}>
        <div style={{
          background:"rgba(255,255,255,0.6)",
          backdropFilter:"blur(12px)",
          borderRadius:28, padding:"28px 20px",
          width:"100%", maxWidth:420,
          boxShadow:"0 18px 50px rgba(0,0,0,0.13)",
          border:"3px solid rgba(255,255,255,0.85)",
          textAlign:"center",
          animation:"slideUp .5s ease",
        }}>
          {/* Round Result */}
          <div style={{fontSize:56,marginBottom:8,animation:"bounce 1.5s infinite",display:"inline-block"}}>
            {isWin ? "🎉" : outcome === "push" ? "🤝" : "💪"}
          </div>
          <p style={{fontFamily:"'Fredoka One',cursive",fontSize:24,color:"#2d3436",marginBottom:16}}>
            {isWin ? "Great Round!" : outcome === "push" ? "Nice Try!" : "Keep Going!"}
          </p>

          {/* Stars Earned */}
          <div style={{
            background:"#fff9e6", borderRadius:20, padding:"14px 20px",
            marginBottom:16, border:"2px solid #FFA50244",
          }}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,flexWrap:"wrap"}}>
              {earnedStars > 0 && (
                <div style={{animation:"popIn .4s ease"}}>
                  <span style={{fontFamily:"'Fredoka One',cursive",fontSize:18,color:"#FFA502"}}>
                    +{earnedStars} ⭐ {outcome === "bj" ? "Blackjack!" : "Win!"}
                  </span>
                </div>
              )}
              {puzzleCorrect && (
                <div style={{animation:"popIn .4s .2s ease both"}}>
                  <span style={{fontFamily:"'Fredoka One',cursive",fontSize:18,color:"#2ED573"}}>
                    +1 ⭐ Puzzle!
                  </span>
                </div>
              )}
              {earnedStars === 0 && !puzzleCorrect && (
                <span style={{fontFamily:"'Fredoka One',cursive",fontSize:16,color:"#b2bec3"}}>
                  No stars this time — you'll get 'em next round!
                </span>
              )}
            </div>
            <div style={{marginTop:8}}>
              <span style={{fontFamily:"'Fredoka One',cursive",fontSize:14,color:"#636e72"}}>
                Total: {progress.stars} ⭐
              </span>
            </div>
          </div>

          {/* Streak */}
          {progress.streak >= 2 && (
            <div style={{
              background:"rgba(255,71,87,0.1)", borderRadius:16, padding:"8px 16px",
              marginBottom:16, animation:"popIn .4s .3s ease both",
            }}>
              <span style={{fontFamily:"'Fredoka One',cursive",fontSize:16,color:"#FF4757"}}>
                🔥 {progress.streak} Win Streak!
              </span>
            </div>
          )}

          {/* New Badge */}
          {showBadge && newBadges.map(bId => {
            const badge = BADGES.find(b => b.id === bId);
            if (!badge) return null;
            return (
              <div key={bId} style={{
                background:"linear-gradient(135deg,#FFA502,#FF6B35)",
                borderRadius:20, padding:"16px 20px", marginBottom:16,
                animation:"cpop .45s cubic-bezier(0.34,1.56,0.64,1)",
              }}>
                <div style={{fontSize:40,marginBottom:4}}>{badge.icon}</div>
                <p style={{fontFamily:"'Fredoka One',cursive",fontSize:18,color:"white"}}>
                  Badge Earned: {badge.name}!
                </p>
              </div>
            );
          })}

          {/* New Level Unlocked */}
          {newLevel && (
            <div style={{
              background:"linear-gradient(135deg,#6c5ce7,#a29bfe)",
              borderRadius:20, padding:"14px 20px", marginBottom:16,
              animation:"cpop .45s .4s cubic-bezier(0.34,1.56,0.64,1) both",
            }}>
              <div style={{fontSize:32,marginBottom:4}}>🚀</div>
              <p style={{fontFamily:"'Fredoka One',cursive",fontSize:16,color:"white"}}>
                Level {newLevel.id} Unlocked: {newLevel.name}!
              </p>
            </div>
          )}

          {/* Actions */}
          <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap",marginTop:8}}>
            <button className="btn" onClick={onContinue} style={{
              background:"linear-gradient(135deg,#FFA502,#FF6B35)",
              padding:"14px 36px", fontSize:20,
              animation:"glow 1.8s infinite",
              boxShadow:"0 8px 24px rgba(255,107,53,.4)",
            }}>🎮 Next Round!</button>
            <button className="btn" onClick={onHome} style={{
              background:"rgba(255,255,255,0.75)", color:"#2d3436",
              padding:"14px 24px", fontSize:16,
              border:"2px solid rgba(255,255,255,0.9)",
              boxShadow:"0 4px 12px rgba(0,0,0,0.1)",
            }}>🏠 Home</button>
          </div>
        </div>
      </div>
    </>
  );
}
