export default function StarBurst({ on }) {
  if (!on) return null;
  return (
    <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:998,display:"flex",alignItems:"center",justifyContent:"center"}}>
      {Array.from({length:12},(_,i)=>(
        <div key={i} style={{
          position:"absolute",
          fontSize: 24 + Math.random()*20,
          animation:`starburst ${0.8+Math.random()*0.6}s ${i*0.05}s ease-out forwards`,
          transform:`rotate(${i*30}deg) translateY(-${40+Math.random()*60}px)`,
        }}>⭐</div>
      ))}
    </div>
  );
}
