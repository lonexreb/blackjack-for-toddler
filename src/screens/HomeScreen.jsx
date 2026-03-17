import { LEVELS, BADGES, CARD_BACKS } from "../constants";

export default function HomeScreen({ progress, onStartGame, onSelectLevel, onSelectCardBack }) {
  const { stars, level, badges, cardBack, streak, bestStreak, totalWins, totalLosses, unlockedLevels, unlockedCardBacks } = progress;

  return (
    <div style={{
      minHeight:"100vh",
      background:"linear-gradient(150deg,#ffecd2 0%,#fcb69f 45%,#a1c4fd 100%)",
      fontFamily:"Nunito,sans-serif",
      padding:"14px 10px 30px",
      display:"flex", flexDirection:"column", alignItems:"center",
    }}>
      {/* Header */}
      <div style={{textAlign:"center",marginBottom:16,animation:"fadeup .5s ease"}}>
        <div style={{fontSize:44,animation:"bounce 2s infinite",display:"inline-block"}}>🃏</div>
        <h1 style={{
          fontFamily:"'Fredoka One',cursive",
          fontSize:"clamp(22px,5vw,38px)",
          color:"#2d3436",
          textShadow:"2px 2px 0 rgba(255,255,255,0.6)",
          lineHeight:1.2, marginTop:4,
        }}>Card Fun! Learn Blackjack 🌟</h1>
      </div>

      {/* Stats Bar */}
      <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap",justifyContent:"center"}}>
        <StatPill label="⭐ Stars" value={stars} color="#FFA502"/>
        <StatPill label="🏆 Wins" value={totalWins} color="#2ED573"/>
        <StatPill label="🔥 Streak" value={streak} color="#FF4757"/>
        {bestStreak > 0 && <StatPill label="💪 Best" value={bestStreak} color="#6c5ce7"/>}
      </div>

      {/* Level Select */}
      <div style={{
        width:"100%", maxWidth:500,
        background:"rgba(255,255,255,0.6)", backdropFilter:"blur(12px)",
        borderRadius:28, padding:"20px 16px", marginBottom:16,
        boxShadow:"0 18px 50px rgba(0,0,0,0.13)",
        border:"3px solid rgba(255,255,255,0.85)",
        animation:"fadeup .5s .1s ease both",
      }}>
        <p style={{fontFamily:"'Fredoka One',cursive",fontSize:22,textAlign:"center",color:"#2d3436",marginBottom:14}}>
          🎮 Choose Your Level
        </p>
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {LEVELS.map(lv => {
            const unlocked = unlockedLevels.includes(lv.id);
            const selected = level === lv.id;
            return (
              <button key={lv.id} className="btn" onClick={() => unlocked && onSelectLevel(lv.id)} style={{
                background: !unlocked ? "#dfe6e9" : selected
                  ? "linear-gradient(135deg,#FFA502,#FF6B35)"
                  : "rgba(255,255,255,0.8)",
                color: !unlocked ? "#b2bec3" : selected ? "white" : "#2d3436",
                padding:"14px 18px", fontSize:16, borderRadius:18,
                display:"flex", alignItems:"center", gap:12,
                textAlign:"left", border: selected ? "3px solid #FF6B35" : "3px solid rgba(255,255,255,0.9)",
                boxShadow: selected ? "0 8px 24px rgba(255,107,53,.3)" : "0 4px 12px rgba(0,0,0,0.08)",
                cursor: unlocked ? "pointer" : "default",
                opacity: unlocked ? 1 : 0.7,
              }}>
                <span style={{fontSize:28,minWidth:36,textAlign:"center"}}>
                  {!unlocked ? "🔒" : lv.id === 1 ? "🔢" : lv.id === 2 ? "➕" : lv.id === 3 ? "🔍" : lv.id === 4 ? "👑" : "🃏"}
                </span>
                <div style={{flex:1}}>
                  <div style={{fontFamily:"'Fredoka One',cursive",fontSize:17}}>
                    Level {lv.id}: {lv.name}
                  </div>
                  <div style={{fontSize:12,fontWeight:700,opacity:0.7,marginTop:2}}>
                    {unlocked ? lv.description : `${lv.starsToUnlock} ⭐ to unlock`}
                  </div>
                </div>
                {selected && <span style={{fontSize:20}}>✅</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Badges */}
      <div style={{
        width:"100%", maxWidth:500,
        background:"rgba(255,255,255,0.6)", backdropFilter:"blur(12px)",
        borderRadius:28, padding:"20px 16px", marginBottom:16,
        boxShadow:"0 18px 50px rgba(0,0,0,0.13)",
        border:"3px solid rgba(255,255,255,0.85)",
        animation:"fadeup .5s .2s ease both",
      }}>
        <p style={{fontFamily:"'Fredoka One',cursive",fontSize:20,textAlign:"center",color:"#2d3436",marginBottom:12}}>
          🎖️ Badges
        </p>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
          {BADGES.map(b => {
            const earned = badges.includes(b.id);
            return (
              <div key={b.id} style={{
                background: earned ? "#fff9e6" : "#f0f0f0",
                borderRadius:16, padding:"12px 8px", textAlign:"center",
                border: earned ? "2px solid #FFA502" : "2px solid #dfe6e9",
                opacity: earned ? 1 : 0.5,
              }}>
                <div style={{fontSize:28}}>{earned ? b.icon : "❓"}</div>
                <div style={{fontFamily:"'Fredoka One',cursive",fontSize:11,color: earned ? "#2d3436" : "#b2bec3",marginTop:4}}>
                  {b.name}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Card Backs */}
      <div style={{
        width:"100%", maxWidth:500,
        background:"rgba(255,255,255,0.6)", backdropFilter:"blur(12px)",
        borderRadius:28, padding:"20px 16px", marginBottom:16,
        boxShadow:"0 18px 50px rgba(0,0,0,0.13)",
        border:"3px solid rgba(255,255,255,0.85)",
        animation:"fadeup .5s .3s ease both",
      }}>
        <p style={{fontFamily:"'Fredoka One',cursive",fontSize:20,textAlign:"center",color:"#2d3436",marginBottom:12}}>
          🎨 Card Backs
        </p>
        <div style={{display:"flex",gap:10,flexWrap:"wrap",justifyContent:"center"}}>
          {CARD_BACKS.map(cb => {
            const unlocked = unlockedCardBacks.includes(cb.id);
            const selected = cardBack === cb.id;
            return (
              <button key={cb.id} className="btn" onClick={() => unlocked && onSelectCardBack(cb.id)} style={{
                width:56, height:80, borderRadius:12,
                background: unlocked ? cb.gradient : "#dfe6e9",
                border: selected ? "3px solid #FFA502" : "3px solid rgba(255,255,255,0.8)",
                boxShadow: selected ? "0 0 0 3px #FFA502, 0 6px 16px rgba(0,0,0,0.2)" : "0 4px 12px rgba(0,0,0,0.1)",
                cursor: unlocked ? "pointer" : "default",
                display:"flex", alignItems:"center", justifyContent:"center",
                opacity: unlocked ? 1 : 0.5,
                padding:0,
              }}>
                {!unlocked && <span style={{fontSize:16}}>🔒</span>}
                {unlocked && selected && <span style={{fontSize:16}}>✓</span>}
              </button>
            );
          })}
        </div>
        <div style={{textAlign:"center",marginTop:8}}>
          <span style={{fontSize:11,fontWeight:700,color:"#b2bec3"}}>
            Earn ⭐ to unlock more!
          </span>
        </div>
      </div>

      {/* Play Button */}
      <button className="btn" onClick={onStartGame} style={{
        background:"linear-gradient(135deg,#FFA502,#FF6B35)",
        padding:"18px 56px", fontSize:26,
        animation:"glow 1.8s infinite",
        boxShadow:"0 8px 24px rgba(255,107,53,.4)",
        marginTop:8,
      }}>🎮 Play Level {level}!</button>
    </div>
  );
}

function StatPill({ label, value, color }) {
  return (
    <div style={{
      background:"rgba(255,255,255,0.75)", borderRadius:18,
      padding:"7px 18px", fontFamily:"'Fredoka One',cursive",
      fontSize:16, color, boxShadow:"0 4px 12px rgba(0,0,0,0.1)",
      border:"2px solid rgba(255,255,255,0.9)",
    }}>{label}: {value}</div>
  );
}
