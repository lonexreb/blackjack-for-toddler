import { useState, useCallback, useEffect, useRef } from "react";

const SUITS = {
  "♥": { color: "#FF4757", name: "Hearts", bg: "#fff0f1", emoji: "❤️" },
  "♦": { color: "#FF6B35", name: "Diamonds", bg: "#fff4f0", emoji: "🔶" },
  "♣": { color: "#2d3436", name: "Clubs", bg: "#f0f0f0", emoji: "🌿" },
  "♠": { color: "#2d3436", name: "Spades", bg: "#f0f0f0", emoji: "🖤" },
};
const RANKS = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];
const VALS  = {A:11,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,10:10,J:10,Q:10,K:10};

function freshDeck() {
  const d = [];
  for (const s of Object.keys(SUITS))
    for (const r of RANKS)
      d.push({ suit: s, rank: r, value: VALS[r] });
  return d.sort(() => Math.random() - 0.5);
}

function total(hand) {
  let t = hand.reduce((s,c)=>s+c.value,0);
  let aces = hand.filter(c=>c.rank==="A").length;
  while (t > 21 && aces-- > 0) t -= 10;
  return t;
}

function Confetti({ on }) {
  if (!on) return null;
  const colors = ["#FF4757","#FFA502","#2ED573","#1E90FF","#FF6B81","#ECCC68","#a29bfe","#fd79a8"];
  return (
    <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:999,overflow:"hidden"}}>
      {Array.from({length:60},(_,i)=>(
        <div key={i} style={{
          position:"absolute",
          left:`${Math.random()*100}%`,
          top:"-30px",
          width:10+Math.random()*10,
          height:10+Math.random()*10,
          background:colors[i%8],
          borderRadius: i%3===0?"50%":"3px",
          animation:`cffall ${1.5+Math.random()*1.5}s ${Math.random()*0.8}s ease-in forwards`,
          transform:`rotate(${Math.random()*360}deg)`,
        }}/>
      ))}
    </div>
  );
}

function CardSprite({ card, hidden=false, isNew=false, flipping=false, dealAnim=false }) {
  const s = SUITS[card.suit];
  const anim = flipping ? "cardflip 0.6s ease" : dealAnim ? "cardslide 0.5s ease" : isNew ? "cpop 0.45s cubic-bezier(0.34,1.56,0.64,1)" : "none";
  return (
    <div style={{
      width:72, height:108,
      background: hidden ? "linear-gradient(135deg,#6c5ce7,#a29bfe)" : "white",
      borderRadius:14,
      boxShadow: isNew
        ? "0 0 0 4px #FFA502, 0 12px 32px rgba(0,0,0,0.25)"
        : "0 6px 20px rgba(0,0,0,0.18)",
      border:"3px solid rgba(255,255,255,0.9)",
      display:"flex", flexDirection:"column",
      alignItems:"center", justifyContent:"center",
      position:"relative", flexShrink:0,
      perspective:600,
      animation: anim,
    }}>
      {hidden ? (
        <span style={{fontSize:32}}>🎴</span>
      ):(
        <>
          <div style={{position:"absolute",top:5,left:7,lineHeight:1}}>
            <div style={{fontFamily:"'Fredoka One',cursive",fontSize:15,color:s.color}}>{card.rank}</div>
            <div style={{fontSize:11,color:s.color}}>{card.suit}</div>
          </div>
          <div style={{fontSize:34,color:s.color,lineHeight:1}}>{card.suit}</div>
          <div style={{position:"absolute",bottom:5,right:7,textAlign:"right",transform:"rotate(180deg)",lineHeight:1}}>
            <div style={{fontFamily:"'Fredoka One',cursive",fontSize:15,color:s.color}}>{card.rank}</div>
            <div style={{fontSize:11,color:s.color}}>{card.suit}</div>
          </div>
        </>
      )}
    </div>
  );
}

function AddRow({ hand, hideSecond=false }) {
  const visible = hideSecond ? [hand[0]] : hand;
  const t = total(visible);
  return (
    <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap",justifyContent:"center",marginTop:8}}>
      {visible.map((c,i)=>(
        <span key={i} style={{display:"flex",alignItems:"center",gap:6}}>
          <div style={{
            background:"#FFA502", color:"white",
            borderRadius:"50%", width:38, height:38,
            display:"flex", alignItems:"center", justifyContent:"center",
            fontSize:16, fontFamily:"'Fredoka One',cursive",
            boxShadow:"0 4px 10px rgba(255,165,2,0.45)",
          }}>{c.value}</div>
          {i<visible.length-1 && <span style={{fontSize:20,color:"#636e72",fontWeight:900}}>+</span>}
        </span>
      ))}
      {visible.length > 1 && <>
        <span style={{fontSize:20,color:"#636e72",fontWeight:900}}>=</span>
        <div style={{
          background: t>21?"#FF4757": t===21?"#2ED573":"#1E90FF",
          color:"white", borderRadius:18,
          padding:"6px 16px", fontSize:20,
          fontFamily:"'Fredoka One',cursive",
          boxShadow:"0 4px 14px rgba(0,0,0,0.2)",
        }}>{t}</div>
      </>}
      {hideSecond && <span style={{fontSize:13,fontWeight:700,color:"#b2bec3"}}>+ ❓</span>}
    </div>
  );
}

function SuitGuide() {
  return (
    <div style={{
      background:"rgba(255,255,255,0.9)", borderRadius:24, padding:16,
      marginBottom:16, boxShadow:"0 8px 24px rgba(0,0,0,0.1)",
      border:"3px solid rgba(255,255,255,0.9)", animation:"fadeup .4s ease",
    }}>
      <p style={{fontFamily:"'Fredoka One',cursive",fontSize:20,textAlign:"center",color:"#2d3436",marginBottom:12}}>
        🃏 The 4 Suits (Shapes!)
      </p>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:12}}>
        {Object.entries(SUITS).map(([sym,info])=>(
          <div key={sym} style={{
            background:info.bg, borderRadius:14, padding:"10px 12px",
            display:"flex", alignItems:"center", gap:8,
            border:`2px solid ${info.color}33`,
          }}>
            <span style={{fontSize:30,color:info.color}}>{sym}</span>
            <div>
              <div style={{fontFamily:"'Fredoka One',cursive",fontSize:15,color:info.color}}>{info.name}</div>
              <div style={{fontSize:12,fontWeight:700,color:"#636e72"}}>{info.emoji}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{background:"#fff9e6",borderRadius:14,padding:12,textAlign:"center",border:"2px solid #FFA50233"}}>
        <p style={{fontFamily:"'Fredoka One',cursive",fontSize:16,color:"#2d3436",marginBottom:6}}>📖 Card Values</p>
        <p style={{fontWeight:700,color:"#636e72",fontSize:13,lineHeight:1.8}}>
          🔢 <b style={{color:"#2d3436"}}>2–10</b> = that number<br/>
          👑 <b style={{color:"#2d3436"}}>J, Q, K</b> = worth <b style={{color:"#FF4757"}}>10</b><br/>
          ⭐ <b style={{color:"#2d3436"}}>Ace (A)</b> = <b style={{color:"#2ED573"}}>11</b> <span style={{color:"#b2bec3"}}>(or 1 if needed!)</span>
        </p>
      </div>
    </div>
  );
}

const RESULTS = {
  win:  { emoji:"🎉", msg:"You WIN! Amazing job!", color:"#00b894", bg:"#d4fde4" },
  bust: { emoji:"😬", msg:"Oops! Over 21! Bust!", color:"#FF4757", bg:"#ffe0e3" },
  lose: { emoji:"😮", msg:"Dealer wins this time!", color:"#e17055", bg:"#ffe8e0" },
  push: { emoji:"🤝", msg:"It's a tie! Good game!", color:"#6c5ce7", bg:"#ede7ff" },
  bj:   { emoji:"🌟", msg:"BLACKJACK! Super amazing!", color:"#FFA502", bg:"#fff3d4" },
};

function useSounds() {
  const ctx = useRef(null);
  const getCtx = () => {
    if (!ctx.current) ctx.current = new (window.AudioContext || window.webkitAudioContext)();
    return ctx.current;
  };
  const noise = (dur, freq) => {
    try {
      const ac = getCtx(), g = ac.createGain(), o = ac.createOscillator();
      const f = ac.createBiquadFilter(); f.type="bandpass"; f.frequency.value=freq;
      const buf = ac.createBuffer(1, ac.sampleRate*dur, ac.sampleRate);
      const d = buf.getChannelData(0);
      for (let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
      const src = ac.createBufferSource(); src.buffer = buf;
      g.gain.setValueAtTime(0.3, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime+dur);
      src.connect(f); f.connect(g); g.connect(ac.destination);
      src.start(); src.stop(ac.currentTime+dur);
    } catch {}
  };
  const tone = (freqs, dur) => {
    try {
      const ac = getCtx();
      freqs.forEach((f, i) => {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = "sine"; o.frequency.value = f;
        g.gain.setValueAtTime(0.25, ac.currentTime+i*dur);
        g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime+(i+1)*dur);
        o.connect(g); g.connect(ac.destination);
        o.start(ac.currentTime+i*dur); o.stop(ac.currentTime+(i+1)*dur);
      });
    } catch {}
  };
  return {
    deal:  () => noise(0.05, 800),
    hit:   () => noise(0.05, 1200),
    flip:  () => noise(0.1, 2000),
    win:   () => tone([523,659,784], 0.18),
    lose:  () => tone([392,330], 0.22),
  };
}

function haptic() { try { navigator.vibrate?.(15); } catch {} }

export default function App() {
  const [deck,     setDeck]     = useState(freshDeck);
  const [player,   setPlayer]   = useState([]);
  const [dealer,   setDealer]   = useState([]);
  const [phase,    setPhase]    = useState("intro");
  const [outcome,  setOutcome]  = useState("");
  const [newIdx,   setNewIdx]   = useState(-1);
  const [confetti, setConfetti] = useState(false);
  const [guide,    setGuide]    = useState(false);
  const [score,    setScore]    = useState(() => {
    try { return JSON.parse(localStorage.getItem("bjscore")) || {w:0,l:0}; } catch { return {w:0,l:0}; }
  });
  const [dealerFull, setDealerFull] = useState([]);
  const [muted,    setMuted]    = useState(() => {
    try { return localStorage.getItem("bjmuted") === "1"; } catch { return false; }
  });
  const [flipping, setFlipping] = useState(false);
  const [dealing,  setDealing]  = useState(false);
  const sounds = useSounds();

  const play = (name) => { if (!muted) sounds[name]?.(); haptic(); };

  useEffect(() => {
    try { localStorage.setItem("bjscore", JSON.stringify(score)); } catch {}
  }, [score]);

  useEffect(() => {
    try { localStorage.setItem("bjmuted", muted ? "1" : "0"); } catch {}
  }, [muted]);

  const flash = (hand) => {
    setNewIdx(hand.length-1);
    setTimeout(()=>setNewIdx(-1), 600);
  };

  const resolve = (pHand, dHand) => {
    const pt=total(pHand), dt=total(dHand);
    let res;
    if      (pt===21 && pHand.length===2) res="bj";
    else if (dt>21 || pt>dt)              res="win";
    else if (pt===dt)                     res="push";
    else                                  res="lose";
    setOutcome(res);
    setPhase("result");
    if (res==="win"||res==="bj") {
      setScore(s=>({...s,w:s.w+1}));
      setConfetti(true); play("win");
      setTimeout(()=>setConfetti(false),3200);
    } else if (res==="bust"||res==="lose") {
      setScore(s=>({...s,l:s.l+1})); play("lose");
    }
  };

  const deal = useCallback(()=>{
    const d = freshDeck();
    const p = [d.pop(), d.pop()];
    const dl= [d.pop(), d.pop()];
    setDeck(d); setPlayer(p); setDealer(dl); setDealerFull(dl);
    setPhase("play"); setOutcome(""); setConfetti(false);
    setDealing(true); setTimeout(()=>setDealing(false), 500);
    flash(p); play("deal");
  },[muted]);

  const hit = () => {
    const d=[...deck], c=d.pop(), p=[...player,c];
    setDeck(d); setPlayer(p); flash(p); play("hit");
    const t=total(p);
    if (t>21) { setOutcome("bust"); setPhase("result"); setScore(s=>({...s,l:s.l+1})); play("lose"); }
    else if (t===21) runDealer(p, d);
  };

  const runDealer = (pHand, overrideDeck) => {
    let dl=[...dealerFull], d=[...(overrideDeck??deck)];
    setPhase("reveal");
    setFlipping(true); play("flip");
    setTimeout(()=>{
      setFlipping(false);
      while(total(dl)<17){ dl=[...dl,d.pop()]; }
      setDeck(d); setDealer(dl); setDealerFull(dl);
      setTimeout(()=>resolve(pHand,dl),500);
    },600);
  };

  const stand = () => runDealer(player);

  const pt = player.length ? total(player) : 0;
  const dt = dealer.length ? total(dealer) : 0;
  const res = RESULTS[outcome];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@700;800;900&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        @keyframes cpop{0%{transform:scale(0) rotate(-15deg);opacity:0}100%{transform:scale(1) rotate(0);opacity:1}}
        @keyframes cffall{0%{top:-30px;opacity:1}100%{top:110vh;opacity:0.4}}
        @keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes wiggle{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}
        @keyframes glow{0%,100%{box-shadow:0 6px 20px rgba(255,165,2,.4)}50%{box-shadow:0 6px 36px rgba(255,165,2,.8)}}
        @keyframes fadeup{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        @keyframes cardflip{0%{transform:rotateY(0)}50%{transform:rotateY(90deg)}100%{transform:rotateY(0)}}
        @keyframes cardslide{0%{transform:translateX(-60px) scale(0.8);opacity:0}100%{transform:translateX(0) scale(1);opacity:1}}
        @keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}
        .btn{border:none;border-radius:22px;font-family:'Fredoka One',cursive;color:white;cursor:pointer;
             transition:transform .15s,box-shadow .15s;outline:none;-webkit-tap-highlight-color:transparent;}
        .btn:hover{transform:scale(1.08);}
        .btn:active{transform:scale(0.95);}
      `}</style>

      <Confetti on={confetti}/>

      <div style={{
        minHeight:"100vh",
        background:"linear-gradient(150deg,#ffecd2 0%,#fcb69f 45%,#a1c4fd 100%)",
        fontFamily:"Nunito,sans-serif",
        padding:"14px 10px 30px",
        display:"flex", flexDirection:"column", alignItems:"center",
      }}>

        {/* HEADER */}
        <div style={{textAlign:"center",marginBottom:12,animation:"fadeup .5s ease"}}>
          <div style={{fontSize:44,animation:"bounce 2s infinite",display:"inline-block"}}>🃏</div>
          <h1 style={{
            fontFamily:"'Fredoka One',cursive",
            fontSize:"clamp(22px,5vw,38px)",
            color:"#2d3436",
            textShadow:"2px 2px 0 rgba(255,255,255,0.6)",
            lineHeight:1.2, marginTop:4,
          }}>Card Fun! Learn Blackjack 🌟</h1>
          <p style={{fontWeight:800,color:"#636e72",fontSize:14,marginTop:4}}>
            Add your cards — get close to{" "}
            <span style={{color:"#FF4757",fontFamily:"'Fredoka One',cursive",fontSize:18}}>21</span>!
          </p>
        </div>

        {/* SCORE */}
        <div style={{display:"flex",gap:12,marginBottom:12,alignItems:"center"}}>
          {[["🏆 Wins",score.w,"#2ED573"],["😬 Losses",score.l,"#FF4757"]].map(([lbl,n,col])=>(
            <div key={lbl} style={{
              background:"rgba(255,255,255,0.75)", borderRadius:18,
              padding:"7px 18px", fontFamily:"'Fredoka One',cursive",
              fontSize:16, color:col, boxShadow:"0 4px 12px rgba(0,0,0,0.1)",
              border:"2px solid rgba(255,255,255,0.9)",
            }}>{lbl}: {n}</div>
          ))}
          <button className="btn" onClick={()=>setMuted(m=>!m)} style={{
            background:"rgba(255,255,255,0.75)", borderRadius:18,
            padding:"7px 14px", fontSize:20,
            boxShadow:"0 4px 12px rgba(0,0,0,0.1)",
            border:"2px solid rgba(255,255,255,0.9)",
            minWidth:44, minHeight:44,
          }}>{muted ? "🔇" : "🔊"}</button>
        </div>

        {/* GUIDE BUTTON */}
        <button className="btn" onClick={()=>setGuide(g=>!g)} style={{
          background:"rgba(255,255,255,0.8)", color:"#2d3436",
          padding:"8px 20px", fontSize:14, marginBottom:12,
          boxShadow:"0 4px 12px rgba(0,0,0,0.1)",
          border:"2px solid rgba(255,255,255,0.9)",
        }}>
          {guide ? "🙈 Hide Guide" : "👀 Learn the Cards!"}
        </button>

        {guide && <div style={{width:"100%",maxWidth:480}}><SuitGuide/></div>}

        {/* BOARD */}
        <div style={{
          background:"rgba(255,255,255,0.6)",
          backdropFilter:"blur(12px)",
          borderRadius:28, padding:"20px 16px",
          width:"100%", maxWidth:500,
          boxShadow:"0 18px 50px rgba(0,0,0,0.13)",
          border:"3px solid rgba(255,255,255,0.85)",
          animation:"fadeup .5s .1s ease both",
        }}>

          {/* INTRO */}
          {phase==="intro" && (
            <div style={{textAlign:"center",padding:"20px 0"}}>
              <div style={{fontSize:64,animation:"wiggle 1.2s infinite",display:"inline-block",marginBottom:12}}>🎮</div>
              <p style={{fontSize:17,fontWeight:800,color:"#2d3436",lineHeight:1.8,marginBottom:20}}>
                You and the Dealer each get cards.<br/>
                Add them up! Closest to{" "}
                <span style={{color:"#FF4757",fontFamily:"'Fredoka One',cursive",fontSize:22}}>21</span> wins!<br/>
                <span style={{color:"#b2bec3",fontSize:14}}>Go over 21 → you bust 😬</span>
              </p>
              <button className="btn" onClick={deal} style={{
                background:"linear-gradient(135deg,#FFA502,#FF6B35)",
                padding:"16px 48px", fontSize:24,
                animation:"glow 1.8s infinite",
                boxShadow:"0 8px 24px rgba(255,107,53,.4)",
              }}>🃏 Deal Cards!</button>
            </div>
          )}

          {phase!=="intro" && (
            <>
              {/* DEALER */}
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
                    <CardSprite key={i} card={c} hidden={phase==="play"&&i===1} isNew={i===newIdx} flipping={flipping&&i===1} dealAnim={dealing}/>
                  ))}
                </div>
                <AddRow hand={dealer} hideSecond={phase==="play"}/>
              </section>

              <div style={{height:2,background:"rgba(0,0,0,0.07)",margin:"0 0 16px"}}/>

              {/* PLAYER */}
              <section style={{marginBottom:16}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
                  <span style={{fontSize:24}}>⭐</span>
                  <span style={{fontFamily:"'Fredoka One',cursive",fontSize:20,color:"#2d3436"}}>Your Cards</span>
                </div>
                <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                  {player.map((c,i)=>(
                    <CardSprite key={i} card={c} isNew={i===newIdx} dealAnim={dealing}/>
                  ))}
                </div>
                <AddRow hand={player}/>

                {phase==="play" && (
                  <div style={{
                    marginTop:12, padding:"10px 14px", borderRadius:16, textAlign:"center",
                    background: pt>21?"#ffe0e3": pt===21?"#d4fde4": pt>=17?"#fff9e6":"#f0f4ff",
                    border:`2px solid ${pt>21?"#FF4757": pt===21?"#2ED573": pt>=17?"#FFA502":"#a29bfe"}44`,
                    animation:"fadeup .3s ease",
                  }}>
                    <p style={{
                      fontFamily:"'Fredoka One',cursive", fontSize:18,
                      color: pt>21?"#FF4757": pt===21?"#00b894": pt>=17?"#e17055":"#6c5ce7",
                    }}>
                      {pt>21   ? "😬 Oops! Over 21! Bust!" :
                       pt===21 ? "🎉 21! Perfect! Woohoo!" :
                       pt>=17  ? `✋ ${pt} is pretty good — maybe stop?` :
                                 `🃏 You have ${pt} — want more cards?`}
                    </p>
                  </div>
                )}
              </section>

              {/* ACTION BUTTONS */}
              {phase==="play" && pt<=21 && (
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

              {/* THINKING */}
              {phase==="reveal" && (
                <div style={{textAlign:"center",padding:14}}>
                  <div style={{fontSize:36,animation:"bounce .6s infinite",display:"inline-block"}}>🤔</div>
                  <p style={{fontFamily:"'Fredoka One',cursive",fontSize:20,color:"#6c5ce7",marginTop:6}}>
                    Dealer is thinking…
                  </p>
                </div>
              )}

              {/* RESULT */}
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
                  <button className="btn" onClick={deal} style={{
                    background:"linear-gradient(135deg,#FFA502,#FF6B35)",
                    padding:"14px 40px", fontSize:20,
                    animation:"glow 1.8s infinite",
                    boxShadow:"0 8px 24px rgba(255,107,53,.4)",
                  }}>🎮 Play Again!</button>
                </div>
              )}
            </>
          )}
        </div>

        <p style={{marginTop:16,fontWeight:800,color:"#636e72",fontSize:13,textAlign:"center"}}>
          <span style={{animation:"bounce 2s infinite",display:"inline-block"}}>💡</span>
          {" "}Try to stay between <b>17–20</b> for the best chance to win!
        </p>
      </div>
    </>
  );
}
