"use client";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import GhibliScene from "./GhibliScene";
import Rabbits from "./Rabbits";

export const VIEW_H = 1516;   // the tall painting; the first 816 units are the opening view

type Glow = { x: number; y: number; w: number; h: number };

// The village painting, fixed behind the page. It pans down as you scroll, and the day turns to evening:
// the sky warms to a sunset, a few early stars appear, and the windows of every hut light up.
export default function WorldBackground({ night }: { night: MotionValue<number> }) {
  const { scrollYProgress } = useScroll();
  const [vh, setVh] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const [glows, setGlows] = useState<Glow[]>([]);
  const [stars, setStars] = useState<{ l: number; t: number; s: number; d: number; dl: number }[]>([]);
  useEffect(() => {
    const f = () => setVh(window.innerHeight);
    f();
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);
  useEffect(() => { const r = Math.random; setStars(Array.from({ length: 36 }, () => ({ l: r() * 100, t: r() * 24, s: 1 + r() * 2.4, d: 2 + r() * 4, dl: -r() * 6 }))); }, []);

  // find every lit window in the painting so a warm light can be placed over it
  useEffect(() => {
    const el = box.current;
    if (!el || !vh) return;
    const measure = () => {
      const c = el.getBoundingClientRect();
      if (!c.width || !c.height) return;
      setGlows([...el.querySelectorAll<SVGPathElement>(".gh-win")].map((w) => {
        const r = w.getBoundingClientRect();
        return { x: ((r.left + r.width / 2 - c.left) / c.width) * 100, y: ((r.top + r.height / 2 - c.top) / c.height) * 100, w: (r.width / c.width) * 100, h: (r.height / c.height) * 100 };
      }));
    };
    const t = setTimeout(measure, 300);
    window.addEventListener("resize", measure);
    return () => { clearTimeout(t); window.removeEventListener("resize", measure); };
  }, [vh]);

  const extra = vh * (VIEW_H / 816 - 1);
  const y = useTransform(scrollYProgress, [0, 1], [0, -extra]);
  const starO = useTransform(night, [0.5, 1], [0, 0.5]);
  const veil = useTransform(night, (v) => v * 0.9);
  const sunO = useTransform(night, (v) => v * 0.9);
  if (!vh) return null;
  return (
    <div className="fixed-shell z-0 overflow-hidden" aria-hidden>
      <motion.div ref={box} className="absolute left-0 top-0 w-full will-change-transform" style={{ y, height: (vh * VIEW_H) / 816 }}>
        <div className="calm-scene absolute inset-0"><GhibliScene viewH={VIEW_H} className="h-full w-full" /></div>
        <Rabbits viewH={VIEW_H} />
        {/* evening: a warm sunset over the village — dusky violet high up, rose and orange toward the horizon, soft amber on the fields.
            multiply keeps all the detail of the painting, so it reads as the same place at golden hour, not a dark filter */}
        <motion.div className="absolute inset-0" style={{ opacity: night, mixBlendMode: "multiply", background: "linear-gradient(180deg, #6a5aa6 0%, #a878b4 16%, #ee9a88 34%, #fbb472 48%, #f5b070 62%, #e0a86e 80%, #c8956a 100%)" }} />
        {/* the low sun glowing behind the hills */}
        <motion.div className="absolute inset-x-0" style={{ top: "14%", height: "40%", opacity: sunO, background: "radial-gradient(ellipse 70% 55% at 50% 62%, rgba(255,170,80,0.62), rgba(255,130,70,0.28) 45%, rgba(255,120,60,0) 75%)" }} />
        <motion.div className="absolute inset-0" style={{ opacity: veil, background: "linear-gradient(180deg, rgba(60,30,90,0.28) 0%, rgba(60,30,60,0) 50%, rgba(50,25,40,0.1) 100%)" }} />
        {/* a few early stars and a pale moon, just coming out */}
        <motion.div className="absolute inset-x-0 top-0" style={{ height: "26%", opacity: starO }}>
          {stars.map((s, i) => (<span key={i} className="twinkle absolute rounded-full bg-white" style={{ left: `${s.l}%`, top: `${s.t / 0.38}%`, width: s.s, height: s.s, animationDuration: `${s.d}s`, animationDelay: `${s.dl}s` }} />))}
          <svg viewBox="0 0 60 60" className="absolute" style={{ right: "12%", top: "8%", width: "11%", filter: "drop-shadow(0 0 12px rgba(255,248,210,0.9))" }}><path d="M40 8 A24 24 0 1 0 40 52 A18 18 0 1 1 40 8Z" fill="#fff6d0" /></svg>
        </motion.div>
        {/* the huts light up */}
        <motion.div className="absolute inset-0" style={{ opacity: night }}>
          {glows.map((g, i) => (
            <div key={i}>
              <div className="lamp-flicker absolute rounded-full" style={{ left: `${g.x - g.w * 2.1}%`, top: `${g.y - g.h * 1.5}%`, width: `${g.w * 4.2}%`, height: `${g.h * 3}%`, background: "radial-gradient(ellipse at 50% 50%, rgba(255,200,110,0.55) 0%, rgba(255,170,70,0.22) 45%, rgba(255,150,50,0) 72%)", animationDelay: `${(i % 7) * 0.4}s` }} />
              <div className="absolute" style={{ left: `${g.x - g.w * 0.5}%`, top: `${g.y - g.h * 0.5}%`, width: `${g.w}%`, height: `${g.h}%`, background: "radial-gradient(ellipse at 50% 55%, #fffbe0, #ffd36b 60%, #ffb347)", borderRadius: "40% 40% 8% 8%", opacity: 0.9 }} />
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
