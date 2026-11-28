"use client";
import { useEffect, useState } from "react";

// Living overlays for each function picture: lights that twinkle, flames that flicker, smoke that rises, petals that fall.
// Everything is positioned in % of the picture, so it stays on the right spot at any size.
const rnd = (seed: number) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };

type Spot = { x: number; y: number; s: number; c?: string };

function Twinkles({ area, n, colors, seed = 3, size = [3, 8] }: { area: [number, number, number, number]; n: number; colors: string[]; seed?: number; size?: [number, number] }) {
  const [pts, setPts] = useState<{ x: number; y: number; s: number; c: string; d: number; dl: number }[]>([]);
  useEffect(() => { const r = rnd(seed); setPts(Array.from({ length: n }, () => ({ x: area[0] + r() * (area[2] - area[0]), y: area[1] + r() * (area[3] - area[1]), s: size[0] + r() * (size[1] - size[0]), c: colors[Math.floor(r() * colors.length)], d: 1.6 + r() * 3, dl: -r() * 5 }))); }, [n, seed]); // eslint-disable-line react-hooks/exhaustive-deps
  return <>{pts.map((p, i) => (<span key={i} className="twinkle absolute rounded-full" style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.s, height: p.s, background: p.c, boxShadow: `0 0 ${p.s * 2.4}px ${p.s * 0.8}px ${p.c}`, animationDuration: `${p.d}s`, animationDelay: `${p.dl}s`, mixBlendMode: "screen" }} />))}</>;
}

function Falling({ n, colors, seed = 5, size = [8, 16], dur = [10, 20] }: { n: number; colors: string[]; seed?: number; size?: [number, number]; dur?: [number, number] }) {
  const [pts, setPts] = useState<{ l: number; s: number; c: string; d: number; dl: number; dx: number; r: number }[]>([]);
  useEffect(() => { const r = rnd(seed); setPts(Array.from({ length: n }, () => ({ l: r() * 100, s: size[0] + r() * (size[1] - size[0]), c: colors[Math.floor(r() * colors.length)], d: dur[0] + r() * (dur[1] - dur[0]), dl: -r() * dur[1], dx: (r() - 0.5) * 160, r: r() * 360 }))); }, [n, seed]); // eslint-disable-line react-hooks/exhaustive-deps
  return <>{pts.map((p, i) => (<span key={i} className="shower-fall absolute block" style={{ left: `${p.l}%`, top: "-6%", width: p.s, height: p.s * 0.72, background: p.c, borderRadius: "60% 40% 60% 40%", opacity: 0.9, animationDuration: `${p.d}s`, animationDelay: `${p.dl}s`, ["--dx" as string]: `${p.dx}px`, ["--r" as string]: `${p.r}deg`, filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.3))" }} />))}</>;
}

function Glows({ spots, color = "255,190,90", pulse = 2.4 }: { spots: Spot[]; color?: string; pulse?: number }) {
  return <>{spots.map((p, i) => (<span key={i} className="lamp-flicker absolute rounded-full" style={{ left: `${p.x - p.s / 2}%`, top: `${p.y - p.s / 2}%`, width: `${p.s}%`, aspectRatio: "1", background: `radial-gradient(circle, rgba(${p.c ?? color},0.75) 0%, rgba(${p.c ?? color},0.3) 40%, rgba(${p.c ?? color},0) 70%)`, mixBlendMode: "screen", animationDuration: `${pulse + (i % 3) * 0.5}s`, animationDelay: `${i * 0.37}s` }} />))}</>;
}

function Flames({ spots }: { spots: Spot[] }) {
  return <>{spots.map((p, i) => (<span key={i} className="flame absolute block rounded-[50%_50%_50%_50%/70%_70%_30%_30%] bg-gradient-to-t from-[#ff8a1c] via-[#ffd36b] to-[#fff8d8]" style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.s}%`, aspectRatio: "0.55", marginLeft: `${-p.s / 2}%`, boxShadow: "0 0 14px 5px rgba(255,190,80,0.8)", animationDelay: `${i * 0.31}s` }} />))}</>;
}

function Rise({ spots, color = "235,235,240", n = 4, dur = 6 }: { spots: Spot[]; color?: string; n?: number; dur?: number }) {
  return <>{spots.flatMap((p, i) => Array.from({ length: n }, (_, k) => (<span key={`${i}-${k}`} className="rise-puff absolute rounded-full" style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.s}%`, aspectRatio: "1", background: `radial-gradient(circle, rgba(${color},0.55), rgba(${color},0) 70%)`, filter: "blur(2px)", animationDuration: `${dur}s`, animationDelay: `${-(k * dur) / n - i * 0.7}s` }} />)))}</>;
}

function Beams({ colors, n = 3, y = 0 }: { colors: string[]; n?: number; y?: number }) {
  return <>{Array.from({ length: n }, (_, i) => (<span key={i} className="beam-sweep absolute" style={{ left: `${(100 / (n + 1)) * (i + 1) - 14}%`, top: `${y}%`, width: "28%", height: "70%", background: `linear-gradient(180deg, ${colors[i % colors.length]}, rgba(255,255,255,0) 85%)`, clipPath: "polygon(42% 0, 58% 0, 100% 100%, 0 100%)", mixBlendMode: "screen", transformOrigin: "50% 0", animationDuration: `${6 + i * 1.7}s`, animationDelay: `${-i * 1.9}s`, opacity: 0.35 }} />))}</>;
}

function Notes({ n = 6, colors }: { n?: number; colors: string[] }) {
  return <>{Array.from({ length: n }, (_, i) => (<span key={i} className="art-note-rise absolute font-bold" style={{ left: `${8 + ((i * 17) % 80)}%`, bottom: "6%", fontSize: 22 + (i % 3) * 8, color: colors[i % colors.length], animationDuration: `${6 + (i % 3) * 2}s`, animationDelay: `${-i * 1.7}s`, textShadow: "0 0 8px rgba(255,255,255,0.6)" }}>{["♪", "♫", "♬"][i % 3]}</span>))}</>;
}

export default function EventFx({ id }: { id: string }) {
  switch (id) {
    case "sangeet":
      return (<>
        <Beams colors={["rgba(255,120,200,0.9)", "rgba(120,170,255,0.9)", "rgba(255,210,120,0.9)", "rgba(160,255,200,0.9)"]} n={4} />
        <Twinkles area={[2, 2, 98, 46]} n={46} colors={["#fff6c8", "#ffd27a", "#ffffff", "#ffb3d6"]} seed={7} />
        <Glows spots={[{ x: 20, y: 36, s: 9, c: "120,160,255" }, { x: 78, y: 42, s: 8, c: "255,200,120" }, { x: 50, y: 6, s: 12, c: "255,240,200" }]} />
        <Notes colors={["#ffe9a8", "#ffb3d6", "#bfe3ff"]} />
        <Falling n={14} colors={["#ff9f1c", "#ffbf47", "#ff7aa8", "#ffffff"]} seed={9} size={[8, 14]} />
      </>);
    case "mehndi":
      return (<>
        <Glows spots={[{ x: 40, y: 38, s: 14 }, { x: 52, y: 41, s: 15 }, { x: 62, y: 38, s: 13 }, { x: 47, y: 34, s: 10 }]} pulse={3} />
        <Twinkles area={[0, 6, 100, 60]} n={40} colors={["#ffe6a8", "#fff6d8", "#ffd27a"]} seed={11} size={[2.5, 6]} />
        <Falling n={12} colors={["#f7b1c8", "#ffd6e0", "#ffe08a", "#ffffff"]} seed={13} size={[8, 15]} />
        <Rise spots={[{ x: 48, y: 90, s: 14 }]} color="255,220,160" n={3} dur={9} />
      </>);
    case "haldi":
      return (<>
        <Beams colors={["rgba(255,236,160,0.95)", "rgba(255,214,120,0.95)", "rgba(255,246,200,0.95)"]} n={3} />
        <Twinkles area={[0, 0, 100, 70]} n={40} colors={["#fff3c4", "#ffe08a", "#ffffff"]} seed={15} size={[2.5, 6]} />
        <Falling n={26} colors={["#ffc83d", "#ff9f1c", "#fff3c4", "#f6b800", "#ffd84a"]} seed={17} size={[6, 12]} dur={[7, 14]} />
        <Glows spots={[{ x: 50, y: 20, s: 40, c: "255,230,150" }]} pulse={5} />
      </>);
    case "ganesh":
      return (<>
        {/* fairy lights twinkle along the marigold strings */}
        <Twinkles area={[2, 3, 82, 30]} n={34} colors={["#fff6c8", "#ffe08a", "#ffffff"]} seed={31} size={[3, 7]} />
        <Twinkles area={[34, 12, 80, 26]} n={12} colors={["#fff6c8", "#ffd27a"]} seed={33} size={[3, 6]} />
        {/* the lamps on the floor flicker, and the incense smoke curls up */}
        <Glows spots={[{ x: 37.4, y: 79.2, s: 14 }, { x: 46.9, y: 78.6, s: 14 }, { x: 32.4, y: 86.6, s: 12 }, { x: 36.4, y: 86.4, s: 12 }]} pulse={1.8} />
        <Flames spots={[{ x: 37.4, y: 78.2, s: 1.7 }, { x: 46.9, y: 77.6, s: 1.7 }, { x: 32.4, y: 85.6, s: 1.5 }, { x: 36.4, y: 85.4, s: 1.5 }]} />
        <Rise spots={[{ x: 26.8, y: 77, s: 5 }, { x: 29.2, y: 76.5, s: 5 }]} color="240,235,230" n={4} dur={7} />
        <Glows spots={[{ x: 10, y: 60, s: 18, c: "255,214,120" }]} pulse={4} />
        <Falling n={12} colors={["#ffbf47", "#ff9f1c", "#f4a6c4", "#ffffff"]} seed={23} size={[8, 14]} />
      </>);
    case "suwal":
      return (<>
        <Glows spots={[{ x: 82, y: 30, s: 60, c: "255,226,170" }]} pulse={6} />
        <Twinkles area={[0, 0, 100, 60]} n={26} colors={["#fff6d8", "#ffe6a8", "#ffffff"]} seed={41} size={[2.5, 5]} />
        <Falling n={16} colors={["#ffb347", "#ff7b00", "#fff3c4", "#d4141c"]} seed={43} size={[7, 12]} dur={[10, 18]} />
        <Rise spots={[{ x: 48, y: 82, s: 12 }, { x: 58, y: 84, s: 10 }]} color="255,250,240" n={3} dur={8} />
      </>);
    case "wedding":
      return (<>
        <Glows spots={[{ x: 26, y: 15, s: 15, c: "255,214,120" }, { x: 77, y: 13, s: 14, c: "255,214,120" }, { x: 62, y: 24, s: 9, c: "255,230,170" }, { x: 8, y: 30, s: 9, c: "255,200,120" }, { x: 90, y: 40, s: 8, c: "255,210,140" }]} pulse={3.2} />
        <Twinkles area={[0, 0, 100, 48]} n={44} colors={["#fff6c8", "#ffe08a", "#ffffff", "#ffd6e0"]} seed={45} size={[2.5, 6]} />
        <Falling n={22} colors={["#f4a6c4", "#ff9f1c", "#ffffff", "#d4141c", "#ffd166"]} seed={47} size={[8, 15]} dur={[9, 17]} />
        <Rise spots={[{ x: 30, y: 98, s: 10 }]} color="255,236,190" n={2} dur={9} />
      </>);
    default:
      return null;
  }
}
