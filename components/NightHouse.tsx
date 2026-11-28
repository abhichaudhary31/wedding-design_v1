"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

// Night falls around the decorated house. The house picture keeps its own colours (it is cut out of the night grade
// using its own outline); the sky, the hills and the meadow go to moonlit blue with stars, a crescent moon and drifting
// night clouds. The only things that light the scene are real sources: the diyas on the steps and balcony and the
// fairy lights along the marigold garlands. Positions are in % of the opening stage (804 x 1634).
export const HOUSE = { l: 3.8, t: 34.9, w: 96 };                  // the house picture's box, in % of the stage
const HH = (HOUSE.w * 804 * 643) / 875 / 1634;                   // its height, in % of the stage
const sx = (hx: number) => HOUSE.l + (HOUSE.w * hx) / 100;       // house % → stage %
const sy = (hy: number) => HOUSE.t + (HH * hy) / 100;
export const DOOR_C = { x: sx(49.5), y: sy(45) };

type Pt = [number, number];
const quad = (a: Pt, b: Pt, c: Pt, t: number): Pt => [(1 - t) ** 2 * a[0] + 2 * (1 - t) * t * b[0] + t * t * c[0], (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * b[1] + t * t * c[1]];
// garland swags in the house picture (house %)
const SWAGS: [Pt, Pt, Pt, number][] = [[[6, 25], [20, 40], [38, 27], 9], [[38, 27], [49, 31], [60, 27], 7], [[60, 27], [76, 40], [95, 25], 9], [[7, 59], [20, 74], [37, 60], 8], [[62, 60], [77, 74], [94, 59], 8]];
// diyas in the picture (house %)
const DIYAS: Pt[] = [[19, 57], [24.5, 57], [29.5, 57], [35, 57], [64, 57], [69, 57], [74.5, 57], [80, 57], [43, 61], [57, 61], [43.5, 69], [57, 69], [44, 77], [56, 77], [44, 85], [56, 85], [12, 88], [20, 88], [80, 88], [88, 88], [37, 96], [57, 96]];
const WARM = ["#fff4cf", "#ffdf8a", "#ffc460"];

const maskStyle = (hasHouse: boolean) => hasHouse ? ({
  WebkitMaskImage: "linear-gradient(#000,#000), url(/intro/house.webp)", maskImage: "linear-gradient(#000,#000), url(/intro/house.webp)",
  WebkitMaskSize: `100% 100%, ${HOUSE.w}% auto`, maskSize: `100% 100%, ${HOUSE.w}% auto`,
  WebkitMaskPosition: `0 0, ${(HOUSE.l / (100 - HOUSE.w)) * 100}% ${(HOUSE.t / (100 - HH)) * 100}%`, maskPosition: `0 0, ${(HOUSE.l / (100 - HOUSE.w)) * 100}% ${(HOUSE.t / (100 - HH)) * 100}%`,
  WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat", WebkitMaskComposite: "xor", maskComposite: "exclude",
} as React.CSSProperties) : {};

export default function NightHouse({ on }: { on: boolean }) {
  const [stars, setStars] = useState<{ l: number; t: number; s: number; d: number; dl: number }[]>([]);
  useEffect(() => { const r = Math.random; setStars(Array.from({ length: 60 }, () => ({ l: r() * 100, t: r() * 100, s: 1 + r() * 2.4, d: 2 + r() * 4, dl: -r() * 6 }))); }, []);
  const fade = { initial: false as const, animate: { opacity: on ? 1 : 0 }, transition: { duration: 2.6, ease: "easeInOut" as const } };
  const dots = SWAGS.flatMap(([a, b, c, n], ci) => Array.from({ length: n }, (_, i) => { const [x, y] = quad(a, b, c, (i + 0.5) / n); return { x: sx(x), y: sy(y), k: (i + ci) % 3, dl: ((i * 7 + ci * 3) % 10) * 0.31 }; }));

  return (
    <>
      {/* the moonlit grade — everywhere except the house itself */}
      <motion.div className="pointer-events-none absolute inset-0 z-[4]" style={maskStyle(true)} {...fade} aria-hidden>
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(5,12,58,0.92) 0%, rgba(10,22,84,0.84) 22%, rgba(16,30,102,0.78) 45%, rgba(22,38,120,0.72) 70%, rgba(26,44,130,0.7) 100%)" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 45%, rgba(2,6,30,0.45) 100%)" }} />
        <div className="absolute inset-x-0 top-0" style={{ height: "34%" }}>
          {stars.map((s, i) => (<span key={i} className="twinkle absolute rounded-full bg-white" style={{ left: `${s.l}%`, top: `${s.t}%`, width: s.s, height: s.s, animationDuration: `${s.d}s`, animationDelay: `${s.dl}s`, boxShadow: s.s > 2 ? "0 0 5px 1px rgba(255,255,255,0.8)" : undefined }} />))}
          <svg viewBox="0 0 60 60" className="absolute" style={{ right: "10%", top: "10%", width: "13%", filter: "drop-shadow(0 0 10px rgba(255,248,210,0.9))" }}><path d="M40 8 A24 24 0 1 0 40 52 A18 18 0 1 1 40 8Z" fill="#fff6d0" /></svg>
        </div>
        {[{ t: 7, w: 46, d: 70, dl: 0 }, { t: 16, w: 38, d: 90, dl: -35 }, { t: 24, w: 52, d: 80, dl: -18 }].map((c, i) => (
          <div key={i} className="nh-cloud absolute left-0" style={{ top: `${c.t}%`, width: `${c.w}%`, animationDuration: `${c.d}s`, animationDelay: `${c.dl}s` }}>
            <div className="relative" style={{ paddingBottom: "30%" }}>
              <div className="absolute inset-x-[4%] bottom-0 h-[40%] rounded-full blur-md" style={{ background: "rgba(70,92,170,0.7)" }} />
              <div className="absolute bottom-[20%] left-[12%] h-[56%] w-[34%] rounded-full blur-md" style={{ background: "rgba(96,120,196,0.75)" }} />
              <div className="absolute bottom-[24%] left-[38%] h-[68%] w-[34%] rounded-full blur-md" style={{ background: "rgba(110,134,208,0.7)" }} />
            </div>
          </div>
        ))}
      </motion.div>

      {/* warm pools thrown by the diyas on the steps, balcony and ground */}
      {DIYAS.map(([x, y], i) => (<motion.div key={`p${i}`} className="lamp-flicker pointer-events-none absolute z-[4] rounded-full" style={{ left: `${sx(x) - 5}%`, top: `${sy(y) - 2.6}%`, width: "10%", height: "5.2%", mixBlendMode: "screen", background: "radial-gradient(ellipse at 50% 55%, rgba(255,176,72,0.55) 0%, rgba(255,150,50,0.25) 45%, rgba(255,130,40,0) 75%)", animationDelay: `${(i % 7) * 0.37}s` }} {...fade} aria-hidden />))}
      {/* the garlands glow where the fairy lights are */}
      <motion.div className="pointer-events-none absolute inset-0 z-[4]" {...fade} aria-hidden>
        {dots.map((d, i) => (<span key={i} className="twinkle absolute rounded-full" style={{ left: `${d.x}%`, top: `${d.y}%`, width: "1.5%", aspectRatio: "1", marginLeft: "-0.75%", background: WARM[d.k], boxShadow: `0 0 0.7cqw 0.25cqw ${WARM[d.k]}, 0 0 2cqw 0.6cqw rgba(255,190,80,0.4)`, animationDuration: `${2.4 + (i % 4) * 0.5}s`, animationDelay: `${d.dl}s` }} />))}
        {DIYAS.map(([x, y], i) => (<span key={`f${i}`} className="flame absolute block rounded-[50%_50%_50%_50%/70%_70%_30%_30%] bg-gradient-to-t from-[#ff9f1c] to-[#fff6c8]" style={{ left: `${sx(x)}%`, top: `${sy(y) - 1.4}%`, width: "0.9%", height: "1.5%", marginLeft: "-0.45%", boxShadow: "0 0 1.1cqw 0.4cqw rgba(255,190,80,0.85)", animationDelay: `${i * 0.2}s` }} />))}
      </motion.div>
    </>
  );
}
