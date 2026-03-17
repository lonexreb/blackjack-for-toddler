import { useState, useMemo } from "react";
import { SUITS, VALS, freshDeck } from "../constants";
import CardSprite from "../components/CardSprite";
import StarBurst from "../components/StarBurst";

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function randomCard(ranks) {
  const suitKeys = Object.keys(SUITS);
  const suit = suitKeys[Math.floor(Math.random() * suitKeys.length)];
  const rank = ranks[Math.floor(Math.random() * ranks.length)];
  return { suit, rank, value: VALS[rank] };
}

function generateWrongAnswers(correct, count, min = 1, max = 30) {
  const wrongs = new Set();
  while (wrongs.size < count) {
    let v = correct + (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 5) + 1);
    v = Math.max(min, Math.min(max, v));
    if (v !== correct) wrongs.add(v);
  }
  return [...wrongs];
}

function WhichNumber({ ranks, optionCount, play, onAnswer }) {
  const puzzle = useMemo(() => {
    const card = randomCard(ranks);
    const wrongs = generateWrongAnswers(card.value, optionCount - 1, 1, 13);
    return { card, options: shuffle([card.value, ...wrongs]) };
  }, []);

  const [selected, setSelected] = useState(null);
  const [hearts, setHearts] = useState(3);
  const [solved, setSolved] = useState(false);
  const [firstTry, setFirstTry] = useState(true);
  const [starBurst, setStarBurst] = useState(false);

  const handlePick = (val) => {
    if (solved || selected === val) return;
    if (val === puzzle.card.value) {
      setSelected(val); setSolved(true); play("correct");
      setStarBurst(true);
      setTimeout(() => { setStarBurst(false); onAnswer(firstTry); }, 1200);
    } else {
      setSelected(val); setFirstTry(false); play("wrong");
      setHearts(h => {
        const next = h - 1;
        if (next <= 0) setTimeout(() => onAnswer(false), 800);
        return next;
      });
    }
  };

  return (
    <div style={{textAlign:"center",animation:"slideUp .4s ease"}}>
      <StarBurst on={starBurst}/>
      <p style={{fontFamily:"'Fredoka One',cursive",fontSize:22,color:"#2d3436",marginBottom:16}}>
        🔢 What is this card worth?
      </p>
      <div style={{display:"flex",justifyContent:"center",marginBottom:20}}>
        <div style={{animation:"wiggle 2s infinite",display:"inline-block"}}>
          <CardSprite card={puzzle.card}/>
        </div>
      </div>
      <Hearts count={hearts}/>
      <div style={{display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap",marginTop:16}}>
        {puzzle.options.map(v => {
          const isCorrect = v === puzzle.card.value;
          const wasWrong = selected === v && !isCorrect;
          return (
            <button key={v} className="btn" onClick={() => handlePick(v)} disabled={solved || wasWrong} style={{
              width:80, height:80, borderRadius:"50%", fontSize:28,
              background: solved && isCorrect ? "linear-gradient(135deg,#2ED573,#00b894)"
                : wasWrong ? "#dfe6e9"
                : "linear-gradient(135deg,#1E90FF,#a1c4fd)",
              animation: solved && isCorrect ? "pulse .5s ease" : wasWrong ? "shake .4s ease" : "none",
              boxShadow: solved && isCorrect ? "0 0 20px rgba(46,213,115,.5)" : "0 6px 16px rgba(0,0,0,0.15)",
              opacity: wasWrong ? 0.4 : 1,
            }}>{v}</button>
          );
        })}
      </div>
    </div>
  );
}

function AddEmUp({ ranks, optionCount, play, onAnswer }) {
  const puzzle = useMemo(() => {
    const count = Math.random() > 0.5 ? 3 : 2;
    const cards = Array.from({ length: count }, () => randomCard(ranks));
    const sum = cards.reduce((s, c) => s + c.value, 0);
    const wrongs = generateWrongAnswers(sum, optionCount - 1, 2, 40);
    return { cards, sum, options: shuffle([sum, ...wrongs]) };
  }, []);

  const [selected, setSelected] = useState(null);
  const [hearts, setHearts] = useState(3);
  const [solved, setSolved] = useState(false);
  const [firstTry, setFirstTry] = useState(true);
  const [starBurst, setStarBurst] = useState(false);

  const handlePick = (val) => {
    if (solved || selected === val) return;
    if (val === puzzle.sum) {
      setSelected(val); setSolved(true); play("correct");
      setStarBurst(true);
      setTimeout(() => { setStarBurst(false); onAnswer(firstTry); }, 1200);
    } else {
      setSelected(val); setFirstTry(false); play("wrong");
      setHearts(h => {
        const next = h - 1;
        if (next <= 0) setTimeout(() => onAnswer(false), 800);
        return next;
      });
    }
  };

  return (
    <div style={{textAlign:"center",animation:"slideUp .4s ease"}}>
      <StarBurst on={starBurst}/>
      <p style={{fontFamily:"'Fredoka One',cursive",fontSize:22,color:"#2d3436",marginBottom:16}}>
        ➕ Add 'Em Up!
      </p>
      <div style={{display:"flex",gap:10,justifyContent:"center",marginBottom:12}}>
        {puzzle.cards.map((c,i) => <CardSprite key={i} card={c}/>)}
      </div>
      {/* Addition row */}
      <div style={{display:"flex",alignItems:"center",gap:8,justifyContent:"center",marginBottom:16,flexWrap:"wrap"}}>
        {puzzle.cards.map((c,i) => (
          <span key={i} style={{display:"flex",alignItems:"center",gap:8}}>
            <span style={{
              background:"#FFA502",color:"white",borderRadius:"50%",
              width:38,height:38,display:"flex",alignItems:"center",justifyContent:"center",
              fontSize:16,fontFamily:"'Fredoka One',cursive",
            }}>{c.value}</span>
            {i < puzzle.cards.length-1 && <span style={{fontSize:20,fontWeight:900,color:"#636e72"}}>+</span>}
          </span>
        ))}
        <span style={{fontSize:20,fontWeight:900,color:"#636e72"}}>=</span>
        <span style={{
          background: solved ? "#2ED573" : "#dfe6e9",
          color: solved ? "white" : "#b2bec3",
          borderRadius:18, padding:"6px 16px", fontSize:20,
          fontFamily:"'Fredoka One',cursive",
          animation: solved ? "popIn .4s ease" : "none",
        }}>{solved ? puzzle.sum : "?"}</span>
      </div>
      <Hearts count={hearts}/>
      <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap",marginTop:12}}>
        {puzzle.options.map(v => {
          const isCorrect = v === puzzle.sum;
          const wasWrong = selected === v && !isCorrect;
          return (
            <button key={v} className="btn" onClick={() => handlePick(v)} disabled={solved || wasWrong} style={{
              padding:"12px 28px", borderRadius:22, fontSize:22,
              background: solved && isCorrect ? "linear-gradient(135deg,#2ED573,#00b894)"
                : wasWrong ? "#dfe6e9"
                : "linear-gradient(135deg,#6c5ce7,#a29bfe)",
              animation: wasWrong ? "shake .4s ease" : "none",
              opacity: wasWrong ? 0.4 : 1,
              boxShadow:"0 6px 16px rgba(0,0,0,0.15)",
            }}>{v}</button>
          );
        })}
      </div>
    </div>
  );
}

function BiggerSmaller({ ranks, play, onAnswer }) {
  const puzzle = useMemo(() => {
    let a, b;
    do { a = randomCard(ranks); b = randomCard(ranks); } while (a.value === b.value && Math.random() > 0.3);
    return { a, b };
  }, []);

  const [solved, setSolved] = useState(false);
  const [wrong, setWrong] = useState(false);
  const [hearts, setHearts] = useState(3);
  const [firstTry, setFirstTry] = useState(true);
  const [starBurst, setStarBurst] = useState(false);
  const [winner, setWinner] = useState(null);

  const correctAnswer = puzzle.a.value > puzzle.b.value ? "a" : puzzle.a.value < puzzle.b.value ? "b" : "same";

  const handlePick = (choice) => {
    if (solved) return;
    if (choice === correctAnswer) {
      setSolved(true); setWinner(choice); play("correct");
      setStarBurst(true);
      setTimeout(() => { setStarBurst(false); onAnswer(firstTry); }, 1200);
    } else {
      setWrong(choice); setFirstTry(false); play("wrong");
      setHearts(h => {
        const next = h - 1;
        if (next <= 0) setTimeout(() => onAnswer(false), 800);
        return next;
      });
      setTimeout(() => setWrong(null), 500);
    }
  };

  return (
    <div style={{textAlign:"center",animation:"slideUp .4s ease"}}>
      <StarBurst on={starBurst}/>
      <p style={{fontFamily:"'Fredoka One',cursive",fontSize:22,color:"#2d3436",marginBottom:16}}>
        ⚖️ Which card is worth MORE?
      </p>
      <div style={{display:"flex",gap:16,justifyContent:"center",alignItems:"center",marginBottom:16}}>
        <button className="btn" onClick={() => handlePick("a")} disabled={solved} style={{
          background:"transparent",border:"none",padding:0,
          animation: solved && winner==="a" ? "bounce .6s infinite" : wrong==="a" ? "shake .4s ease" : "none",
          transform: solved && winner==="a" ? "scale(1.1)" : "scale(1)",
        }}>
          <CardSprite card={puzzle.a}/>
        </button>
        <span style={{fontFamily:"'Fredoka One',cursive",fontSize:28,color:"#FF4757"}}>VS</span>
        <button className="btn" onClick={() => handlePick("b")} disabled={solved} style={{
          background:"transparent",border:"none",padding:0,
          animation: solved && winner==="b" ? "bounce .6s infinite" : wrong==="b" ? "shake .4s ease" : "none",
          transform: solved && winner==="b" ? "scale(1.1)" : "scale(1)",
        }}>
          <CardSprite card={puzzle.b}/>
        </button>
      </div>
      <Hearts count={hearts}/>
      <button className="btn" onClick={() => handlePick("same")} disabled={solved} style={{
        background: solved && winner==="same" ? "linear-gradient(135deg,#2ED573,#00b894)" : "linear-gradient(135deg,#6c5ce7,#a29bfe)",
        padding:"12px 28px", fontSize:16, marginTop:12,
        animation: wrong==="same" ? "shake .4s ease" : "none",
        boxShadow:"0 6px 16px rgba(0,0,0,0.15)",
      }}>🤝 They're the same!</button>
      {solved && (
        <p style={{fontFamily:"'Fredoka One',cursive",fontSize:14,color:"#636e72",marginTop:12,animation:"fadeup .3s ease"}}>
          {puzzle.a.rank} = {puzzle.a.value}, {puzzle.b.rank} = {puzzle.b.value}
          {puzzle.a.value !== puzzle.b.value
            ? ` → ${Math.max(puzzle.a.value, puzzle.b.value)} is more!`
            : " → They're equal!"}
        </p>
      )}
    </div>
  );
}

function MissingNumber({ ranks, optionCount, play, onAnswer }) {
  const puzzle = useMemo(() => {
    const a = randomCard(ranks);
    const b = randomCard(ranks);
    const sum = a.value + b.value;
    const missing = Math.random() > 0.5 ? "a" : "b";
    const answer = missing === "a" ? a.value : b.value;
    const wrongs = generateWrongAnswers(answer, optionCount - 1, 1, 20);
    return { a, b, sum, missing, answer, options: shuffle([answer, ...wrongs]) };
  }, []);

  const [selected, setSelected] = useState(null);
  const [hearts, setHearts] = useState(3);
  const [solved, setSolved] = useState(false);
  const [firstTry, setFirstTry] = useState(true);
  const [starBurst, setStarBurst] = useState(false);

  const handlePick = (val) => {
    if (solved || selected === val) return;
    if (val === puzzle.answer) {
      setSelected(val); setSolved(true); play("correct");
      setStarBurst(true);
      setTimeout(() => { setStarBurst(false); onAnswer(firstTry); }, 1200);
    } else {
      setSelected(val); setFirstTry(false); play("wrong");
      setHearts(h => {
        const next = h - 1;
        if (next <= 0) setTimeout(() => onAnswer(false), 800);
        return next;
      });
    }
  };

  return (
    <div style={{textAlign:"center",animation:"slideUp .4s ease"}}>
      <StarBurst on={starBurst}/>
      <p style={{fontFamily:"'Fredoka One',cursive",fontSize:22,color:"#2d3436",marginBottom:16}}>
        🧩 Find the Missing Number!
      </p>
      {/* Equation */}
      <div style={{display:"flex",alignItems:"center",gap:10,justifyContent:"center",marginBottom:20,flexWrap:"wrap"}}>
        {puzzle.missing === "a" ? (
          <div style={{
            width:52, height:52, borderRadius:14,
            border:"3px dashed #FFA502", display:"flex",alignItems:"center",justifyContent:"center",
            fontFamily:"'Fredoka One',cursive", fontSize:24,
            color: solved ? "#2ED573" : "#FFA502",
            background: solved ? "#d4fde4" : "white",
            animation: solved ? "cardflip .6s ease" : "none",
          }}>{solved ? puzzle.answer : "?"}</div>
        ) : (
          <div style={{
            background:"#FFA502",color:"white",borderRadius:"50%",
            width:48,height:48,display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:20,fontFamily:"'Fredoka One',cursive",
          }}>{puzzle.a.value}</div>
        )}
        <span style={{fontSize:24,fontWeight:900,color:"#636e72"}}>+</span>
        {puzzle.missing === "b" ? (
          <div style={{
            width:52, height:52, borderRadius:14,
            border:"3px dashed #FFA502", display:"flex",alignItems:"center",justifyContent:"center",
            fontFamily:"'Fredoka One',cursive", fontSize:24,
            color: solved ? "#2ED573" : "#FFA502",
            background: solved ? "#d4fde4" : "white",
            animation: solved ? "cardflip .6s ease" : "none",
          }}>{solved ? puzzle.answer : "?"}</div>
        ) : (
          <div style={{
            background:"#FFA502",color:"white",borderRadius:"50%",
            width:48,height:48,display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:20,fontFamily:"'Fredoka One',cursive",
          }}>{puzzle.b.value}</div>
        )}
        <span style={{fontSize:24,fontWeight:900,color:"#636e72"}}>=</span>
        <div style={{
          background:"#1E90FF",color:"white",borderRadius:18,
          padding:"8px 18px",fontSize:22,fontFamily:"'Fredoka One',cursive",
        }}>{puzzle.sum}</div>
      </div>
      <Hearts count={hearts}/>
      <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap",marginTop:12}}>
        {puzzle.options.map(v => {
          const isCorrect = v === puzzle.answer;
          const wasWrong = selected === v && !isCorrect;
          return (
            <button key={v} className="btn" onClick={() => handlePick(v)} disabled={solved || wasWrong} style={{
              width:72, height:72, borderRadius:"50%", fontSize:24,
              background: solved && isCorrect ? "linear-gradient(135deg,#2ED573,#00b894)"
                : wasWrong ? "#dfe6e9"
                : "linear-gradient(135deg,#FF6B35,#FFA502)",
              animation: wasWrong ? "shake .4s ease" : "none",
              opacity: wasWrong ? 0.4 : 1,
              boxShadow:"0 6px 16px rgba(0,0,0,0.15)",
            }}>{v}</button>
          );
        })}
      </div>
    </div>
  );
}

function Hearts({ count }) {
  return (
    <div style={{display:"flex",gap:4,justifyContent:"center",marginBottom:4}}>
      {[0,1,2].map(i => (
        <span key={i} style={{fontSize:20,opacity:i<count?1:0.2,transition:"opacity .3s"}}>{i<count?"❤️":"🖤"}</span>
      ))}
    </div>
  );
}

export default function PuzzleScreen({ levelConfig, progress, play, onComplete }) {
  const [skipped, setSkipped] = useState(false);
  const hints = progress.getAdaptiveHints();
  const optionCount = hints.puzzleOptionCount;

  const puzzleType = useMemo(() => {
    const types = levelConfig.puzzleTypes;
    return types[Math.floor(Math.random() * types.length)];
  }, []);

  const handleAnswer = (correct) => {
    onComplete(correct);
  };

  const handleSkip = () => {
    setSkipped(true);
    onComplete(false);
  };

  return (
    <div style={{
      minHeight:"100vh",
      background:"linear-gradient(150deg,#ffecd2 0%,#fcb69f 45%,#a1c4fd 100%)",
      fontFamily:"Nunito,sans-serif",
      padding:"14px 10px 30px",
      display:"flex", flexDirection:"column", alignItems:"center",
    }}>
      <div style={{textAlign:"center",marginBottom:12,animation:"fadeup .3s ease"}}>
        <p style={{fontFamily:"'Fredoka One',cursive",fontSize:16,color:"#6c5ce7"}}>⏳ Puzzle Time!</p>
      </div>

      <div style={{
        background:"rgba(255,255,255,0.6)",
        backdropFilter:"blur(12px)",
        borderRadius:28, padding:"24px 16px",
        width:"100%", maxWidth:500,
        boxShadow:"0 18px 50px rgba(0,0,0,0.13)",
        border:"3px solid rgba(255,255,255,0.85)",
      }}>
        {puzzleType === "which_number" && <WhichNumber ranks={levelConfig.ranks} optionCount={optionCount} play={play} onAnswer={handleAnswer}/>}
        {puzzleType === "add_em_up" && <AddEmUp ranks={levelConfig.ranks} optionCount={optionCount} play={play} onAnswer={handleAnswer}/>}
        {puzzleType === "bigger_smaller" && <BiggerSmaller ranks={levelConfig.ranks} play={play} onAnswer={handleAnswer}/>}
        {puzzleType === "missing_number" && <MissingNumber ranks={levelConfig.ranks} optionCount={optionCount} play={play} onAnswer={handleAnswer}/>}
      </div>

      <button className="btn" onClick={handleSkip} style={{
        background:"rgba(255,255,255,0.6)", color:"#b2bec3",
        padding:"10px 24px", fontSize:14, marginTop:16,
        border:"2px solid rgba(255,255,255,0.8)",
        boxShadow:"0 4px 12px rgba(0,0,0,0.08)",
      }}>Skip →</button>
    </div>
  );
}
