import { SUITS, CARD_BACKS } from "../constants";

export default function CardSprite({ card, hidden=false, isNew=false, flipping=false, dealAnim=false, cardBack="purple" }) {
  const s = SUITS[card.suit];
  const anim = flipping ? "cardflip 0.6s ease" : dealAnim ? "cardslide 0.5s ease" : isNew ? "cpop 0.45s cubic-bezier(0.34,1.56,0.64,1)" : "none";
  const backStyle = CARD_BACKS.find(b => b.id === cardBack) || CARD_BACKS[0];
  return (
    <div style={{
      width:72, height:108,
      background: hidden ? backStyle.gradient : "white",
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
