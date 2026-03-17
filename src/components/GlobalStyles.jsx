export default function GlobalStyles() {
  return (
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
      @keyframes starburst{0%{transform:scale(0) rotate(0);opacity:1}50%{transform:scale(1.3) rotate(180deg);opacity:1}100%{transform:scale(0) rotate(360deg);opacity:0}}
      @keyframes shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}
      @keyframes popIn{0%{transform:scale(0)}60%{transform:scale(1.2)}100%{transform:scale(1)}}
      @keyframes slideUp{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:translateY(0)}}
      @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}
      .btn{border:none;border-radius:22px;font-family:'Fredoka One',cursive;color:white;cursor:pointer;
           transition:transform .15s,box-shadow .15s;outline:none;-webkit-tap-highlight-color:transparent;}
      .btn:hover{transform:scale(1.08);}
      .btn:active{transform:scale(0.95);}
    `}</style>
  );
}
