import { total } from "../constants";

export default function AddRow({ hand, hideSecond=false }) {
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
