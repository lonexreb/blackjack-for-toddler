export default function Confetti({ on }) {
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
