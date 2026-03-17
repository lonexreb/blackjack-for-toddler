import { SUITS } from "../constants";

export default function SuitGuide() {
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
