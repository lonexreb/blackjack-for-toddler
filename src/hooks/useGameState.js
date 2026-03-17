import { useState, useCallback, useRef } from "react";
import { freshDeck, total } from "../constants";

export function useGameState({ levelConfig, onResult, play }) {
  const [deck,       setDeck]       = useState([]);
  const [player,     setPlayer]     = useState([]);
  const [dealer,     setDealer]     = useState([]);
  const [phase,      setPhase]      = useState("idle");  // idle | play | reveal | result
  const [outcome,    setOutcome]    = useState("");
  const [newIdx,     setNewIdx]     = useState(-1);
  const [flipping,   setFlipping]   = useState(false);
  const [dealing,    setDealing]    = useState(false);
  const dealerFull   = useRef([]);
  const playerRef    = useRef([]);
  const deckRef      = useRef([]);

  const flash = (hand) => {
    setNewIdx(hand.length-1);
    setTimeout(()=>setNewIdx(-1), 600);
  };

  const resolve = useCallback((pHand, dHand) => {
    const pt=total(pHand), dt=total(dHand);
    const target = levelConfig.target || 21;
    let res;
    if      (pt===target && pHand.length===2 && target===21) res="bj";
    else if (dt>target || pt>dt) res="win";
    else if (pt===dt)            res="push";
    else                         res="lose";
    setOutcome(res);
    setPhase("result");
    onResult(res, pt, dt);
  }, [levelConfig, onResult]);

  const runDealerInternal = useCallback((pHand, overrideDeck) => {
    let dl=[...dealerFull.current], d=[...overrideDeck];
    const target = levelConfig.target || 21;
    const dealerTarget = Math.min(17, target - 4);
    setPhase("reveal");
    setFlipping(true); play("flip");
    setTimeout(()=>{
      setFlipping(false);
      while(total(dl) < dealerTarget){ dl=[...dl,d.pop()]; }
      setDeck(d); setDealer(dl);
      deckRef.current = d;
      dealerFull.current = dl;
      setTimeout(()=>resolve(pHand,dl),500);
    },600);
  }, [levelConfig, play, resolve]);

  const deal = useCallback(() => {
    const d = freshDeck(levelConfig.ranks);
    const p = [d.pop(), d.pop()];
    const dl= [d.pop(), d.pop()];
    setDeck(d); setPlayer(p); setDealer(dl);
    deckRef.current = d;
    playerRef.current = p;
    dealerFull.current = dl;
    setPhase("play"); setOutcome("");
    setDealing(true); setTimeout(()=>setDealing(false), 500);
    flash(p); play("deal");
  }, [levelConfig, play]);

  const hit = useCallback(() => {
    const d = [...deckRef.current];
    const c = d.pop();
    const p = [...playerRef.current, c];
    deckRef.current = d;
    playerRef.current = p;
    setDeck(d); setPlayer(p);
    flash(p); play("hit");
    const t = total(p);
    const target = levelConfig.target || 21;
    if (t > target) {
      setOutcome("bust"); setPhase("result");
      onResult("bust");
    } else if (t === target || (levelConfig.maxCards && p.length >= levelConfig.maxCards)) {
      runDealerInternal(p, d);
    } else if (levelConfig.autoStandAt && t >= levelConfig.autoStandAt) {
      runDealerInternal(p, d);
    }
  }, [levelConfig, play, onResult, runDealerInternal]);

  const stand = useCallback(() => {
    runDealerInternal(playerRef.current, deckRef.current);
  }, [runDealerInternal]);

  const pt = player.length ? total(player) : 0;
  const dt = dealer.length ? total(dealer) : 0;

  return {
    deck, player, dealer, phase, outcome, newIdx, flipping, dealing,
    pt, dt, deal, hit, stand,
  };
}
