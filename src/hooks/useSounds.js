import { useRef } from "react";

export function useSounds() {
  const ctx = useRef(null);
  const getCtx = () => {
    if (!ctx.current) ctx.current = new (window.AudioContext || window.webkitAudioContext)();
    return ctx.current;
  };
  const noise = (dur, freq) => {
    try {
      const ac = getCtx(), g = ac.createGain();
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
    deal:     () => noise(0.05, 800),
    hit:      () => noise(0.05, 1200),
    flip:     () => noise(0.1, 2000),
    win:      () => tone([523,659,784], 0.18),
    lose:     () => tone([392,330], 0.22),
    correct:  () => tone([659,784,1047], 0.12),
    wrong:    () => tone([330,262], 0.15),
    levelUp:  () => tone([523,659,784,1047], 0.15),
    badgeEarned: () => tone([784,988,1175,1319], 0.12),
  };
}
