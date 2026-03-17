import { useState } from "react";
import { RESULTS } from "../constants";
import { useGameState } from "../hooks/useGameState";
import CardSprite from "../components/CardSprite";
import AddRow from "../components/AddRow";
import SuitGuide from "../components/SuitGuide";
import Confetti from "../components/Confetti";

export default function GameScreen({ levelConfig, progress, play, onRoundEnd, onHome }) {
  const [confetti, setConfetti] = useState(false);
  const [guide, setGuide] = useState(false);
  const [started, setStarted] = useState(false);

  const onResult = (res) => {
    if (res === "win" || res === "bj") {
      setConfetti(true); play("win");
      setTimeout(() => setConfetti(false), 3200);
    } else if (res === "bust" || res === "lose") {
      play("lose");
    }
  };

  const game = useGameState({ levelConfig, onResult, play });
  const { player, dealer, phase, outcome, newIdx, flipping, dealing, pt, dt, deal, hit, stand } = game;
  const res = RESULTS[outcome];
  const target = levelConfig.target || 21;

  const handleDeal = () => {
    if (!started) setStarted(true);
    deal();
  };

  const handleNextRound = () => {
    onRoundEnd(outcome, pt, dt);
  };

  return (
    <>
      <Confetti on={confetti}/>
      <div style={{
        minHeight:"100vh",
        background:"linear-gradient(150deg,#ffecd2 0%,#fcb69f 45%,#a1c4fd 100%)",
        fontFamily:"Nunito,sans-serif",
        padding:"14px 10px 30px",
        display:"flex", flexDirection:"column", alignItems:"center",
      }}>
        {/* Header */}
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12,width:"100%",maxWidth:500}}>
          <button className="btn" onClick={onHome} style={{
            background:"rgba(255,255,255,0.75)", borderRadius:18,
            padding:"8px 14px", fontSize:16,
            border:"2px solid rgba(255,255,255,0.9)",
            boxShadow:"0 4px 12px rgba(0,0,0,0.1)",
            color:"#2d3436",
          }}>🏠</button>
          <div style={{flex:1,textAlign:"center"}}>
            <span style={{fontFamily:"'Fredoka One',cursive",fontSize:18,color:"#2d3436"}}>
              Level {levelConfig.id}: {levelConfig.name}
            </span>
          </div>
          <div style={{
            background:"rgba(255,255,255,0.75)", borderRadius:18,
            padding:"7px 14px", fontFamily:"'Fredoka One',cursive",
            fontSize:14, color:"#FFA502",
            boxShadow:"0 4px 12px rgba(0,0,0,0.1)",
            border:"2px solid rgba(255,255,255,0.9)",
          }}>⭐ {progress.stars}</div>
        </div>

        {/* Streak */}
        {progress.streak > 0 && (
          <div style={{
            background:"rgba(255,71,87,0.15)", borderRadius:18,
            padding:"4px 16px", marginBottom:10,
            fontFamily:"'Fredoka One',cursive", fontSize:14, color:"#FF4757",
          }}>🔥 Streak: {progress.streak}</div>
        )}

        {/* Guide Button */}
        <button className="btn" onClick={()=>setGuide(g=>!g)} style={{
          background:"rgba(255,255,255,0.8)", color:"#2d3436",
          padding:"8px 20px", fontSize:14, marginBottom:12,
          boxShadow:"0 4px 12px rgba(0,0,0,0.1)",
          border:"2px solid rgba(255,255,255,0.9)",
        }}>
          {guide ? "🙈 Hide Guide" : "👀 Learn the Cards!"}
        </button>

        {guide && <div style={{width:"100%",maxWidth:480}}><SuitGuide/></div>}

        {/* Board */}
        <div style={{
          background:"rgba(255,255,255,0.6)",
          backdropFilter:"blur(12px)",
          borderRadius:28, padding:"20px 16px",
          width:"100%", maxWidth:500,
          boxShadow:"0 18px 50px rgba(0,0,0,0.13)",
          border:"3px solid rgba(255,255,255,0.85)",
          animation:"fadeup .5s .1s ease both",
        }}>

          {/* Pre-deal */}
          {!started && (
            <div style={{textAlign:"center",padding:"20px 0"}}>
              <div style={{fontSize:64,animation:"wiggle 1.2s infinite",display:"inline-block",marginBottom:12}}>🎮</div>
              <p style={{fontSize:17,fontWeight:800,color:"#2d3436",lineHeight:1.8,marginBottom:20}}>
                {levelConfig.id === 1 ? (
                  <>Add your cards! Try to reach <span style={{color:"#FF4757",fontFamily:"'Fredoka One',cursive",fontSize:22}}>{target}</span>!<br/>
                  <span style={{color:"#b2bec3",fontSize:14}}>Cards are small: 2, 3, 4, 5</span></>
                ) : (
                  <>Add your cards — get close to{" "}
                  <span style={{color:"#FF4757",fontFamily:"'Fredoka One',cursive",fontSize:22}}>{target}</span>!<br/>
                  <span style={{color:"#b2bec3",fontSize:14}}>Go over {target} → you bust 😬</span></>
                )}
              </p>
              <button className="btn" onClick={handleDeal} style={{
                background:"linear-gradient(135deg,#FFA502,#FF6B35)",
                padding:"16px 48px", fontSize:24,
                animation:"glow 1.8s infinite",
                boxShadow:"0 8px 24px rgba(255,107,53,.4)",
              }}>🃏 Deal Cards!</button>
            </div>
          )}

          {started && phase !== "idle" && (
            <>
              {/* Dealer */}
              <section style={{marginBottom:16}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
                  <span style={{fontSize:24}}>🤖</span>
                  <span style={{fontFamily:"'Fredoka One',cursive",fontSize:20,color:"#2d3436"}}>Dealer's Cards</span>
                  {phase==="play" && (
                    <span style={{background:"#dfe6e9",borderRadius:16,padding:"3px 10px",fontSize:12,fontWeight:800,color:"#636e72"}}>
                      1 is secret 🤫
                    </span>
                  )}
                </div>
                <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                  {dealer.map((c,i)=>(
                    <CardSprite key={i} card={c} hidden={phase==="play"&&i===1} isNew={i===newIdx} flipping={flipping&&i===1} dealAnim={dealing} cardBack={progress.cardBack}/>
                  ))}
                </div>
                <AddRow hand={dealer} hideSecond={phase==="play"}/>
              </section>

              <div style={{height:2,background:"rgba(0,0,0,0.07)",margin:"0 0 16px"}}/>

              {/* Player */}
              <section style={{marginBottom:16}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
                  <span style={{fontSize:24}}>⭐</span>
                  <span style={{fontFamily:"'Fredoka One',cursive",fontSize:20,color:"#2d3436"}}>Your Cards</span>
                </div>
                <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                  {player.map((c,i)=>(
                    <CardSprite key={i} card={c} isNew={i===newIdx} dealAnim={dealing} cardBack={progress.cardBack}/>
                  ))}
                </div>
                <AddRow hand={player}/>

                {phase==="play" && (
                  <div style={{
                    marginTop:12, padding:"10px 14px", borderRadius:16, textAlign:"center",
                    background: pt>target?"#ffe0e3": pt===target?"#d4fde4": pt>=target-4?"#fff9e6":"#f0f4ff",
                    border:`2px solid ${pt>target?"#FF4757": pt===target?"#2ED573": pt>=target-4?"#FFA502":"#a29bfe"}44`,
                    animation:"fadeup .3s ease",
                  }}>
                    <p style={{
                      fontFamily:"'Fredoka One',cursive", fontSize:18,
                      color: pt>target?"#FF4757": pt===target?"#00b894": pt>=target-4?"#e17055":"#6c5ce7",
                    }}>
                      {pt>target   ? `😬 Oops! Over ${target}! Bust!` :
                       pt===target ? `🎉 ${target}! Perfect! Woohoo!` :
                       pt>=target-4? `✋ ${pt} is pretty good — maybe stop?` :
                                     `🃏 You have ${pt} — want more cards?`}
                    </p>
                  </div>
                )}
              </section>

              {/* Action Buttons */}
              {phase==="play" && pt<=target && (
                <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
                  <button className="btn" onClick={hit} style={{
                    background:"linear-gradient(135deg,#FF6B35,#FF4757)",
                    padding:"14px 36px", fontSize:20,
                    boxShadow:"0 8px 20px rgba(255,71,87,.35)",
                  }}>🃏 Hit Me!</button>
                  <button className="btn" onClick={stand} style={{
                    background:"linear-gradient(135deg,#2ED573,#00b894)",
                    padding:"14px 36px", fontSize:20,
                    boxShadow:"0 8px 20px rgba(46,213,115,.35)",
                  }}>✋ Stand!</button>
                </div>
              )}

              {/* Thinking */}
              {phase==="reveal" && (
                <div style={{textAlign:"center",padding:14}}>
                  <div style={{fontSize:36,animation:"bounce .6s infinite",display:"inline-block"}}>🤔</div>
                  <p style={{fontFamily:"'Fredoka One',cursive",fontSize:20,color:"#6c5ce7",marginTop:6}}>
                    Dealer is thinking…
                  </p>
                </div>
              )}

              {/* Result */}
              {phase==="result" && res && (
                <div style={{
                  textAlign:"center", padding:"20px 14px",
                  background:res.bg, borderRadius:22,
                  animation:"cpop .45s cubic-bezier(0.34,1.56,0.64,1)",
                  border:`2px solid ${res.color}44`,
                }}>
                  <div style={{
                    fontSize:56, marginBottom:6, display:"inline-block",
                    animation:(outcome==="win"||outcome==="bj")?"bounce .9s infinite":"none",
                  }}>{res.emoji}</div>
                  <p style={{fontFamily:"'Fredoka One',cursive",fontSize:26,color:res.color,marginBottom:10}}>
                    {res.msg}
                  </p>
                  <div style={{display:"flex",gap:16,justifyContent:"center",marginBottom:16,flexWrap:"wrap"}}>
                    {[["⭐ You",pt],["🤖 Dealer",dt]].map(([lbl,n])=>(
                      <div key={lbl} style={{
                        background:"rgba(255,255,255,0.7)", borderRadius:14,
                        padding:"8px 20px", fontFamily:"'Fredoka One',cursive",
                        fontSize:18, color:"#2d3436",
                      }}>{lbl}: <span style={{color:res.color}}>{n}</span></div>
                    ))}
                  </div>
                  <button className="btn" onClick={handleNextRound} style={{
                    background:"linear-gradient(135deg,#FFA502,#FF6B35)",
                    padding:"14px 40px", fontSize:20,
                    animation:"glow 1.8s infinite",
                    boxShadow:"0 8px 24px rgba(255,107,53,.4)",
                  }}>➡️ Continue!</button>
                </div>
              )}
            </>
          )}
        </div>

        <p style={{marginTop:16,fontWeight:800,color:"#636e72",fontSize:13,textAlign:"center"}}>
          <span style={{animation:"bounce 2s infinite",display:"inline-block"}}>💡</span>
          {" "}Try to stay between <b>{target-4}–{target-1}</b> for the best chance to win!
        </p>
      </div>
    </>
  );
}
