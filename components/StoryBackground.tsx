"use client";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useState } from "react";

type Bit = { l: number; t: number; s: number; d: number; dl: number; x: number; c: string };

// The night-sky devotional picture, as a gentle "live wallpaper": the picture breathes and drifts, a second
// soft layer of the same picture flows the other way like drifting nebula, the stars twinkle, an occasional
// shooting star crosses, golden dust rises and pink petals fall. `p` (0..1) blends it in from the village scene.
export default function StoryBackground({ p }: { p: MotionValue<number> }) {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-5%"]);
  const opacity = useTransform(p, (v) => v * v * (3 - 2 * v));          // smoothstep, so the dissolve eases in and out
  const mistOpacity = useTransform(p, [0, 0.3, 0.8], [0, 0.6, 0]);      // a pale mist only appears mid-blend, so the village looks normal before and after
  const [stars, setStars] = useState<Bit[]>([]);
  const [dust, setDust] = useState<Bit[]>([]);
  const [petals, setPetals] = useState<Bit[]>([]);
  useEffect(() => {
    const r = Math.random;
    setStars(Array.from({ length: 70 }, () => ({ l: r() * 100, t: r() * 100, s: 1 + r() * 2.2, d: 2 + r() * 4, dl: -r() * 6, x: 0, c: "#fff" })));
    setDust(Array.from({ length: 16 }, () => ({ l: r() * 100, t: 0, s: 2 + r() * 3, d: 16 + r() * 14, dl: -r() * 24, x: (r() - 0.5) * 60, c: "#ffd76a" })));
    const pc = ["#f4a6c4", "#ffd0e2", "#ffffff", "#f48fb1"];
    setPetals(Array.from({ length: 10 }, (_, i) => ({ l: r() * 100, t: 0, s: 8 + r() * 6, d: 22 + r() * 16, dl: -r() * 30, x: (r() - 0.5) * 140, c: pc[i % 4] })));
  }, []);

  return (
    <>
      {/* a pale mist of the village sky, fading out as the night comes in — this is what blends the two scenes */}
      <motion.div className="fixed-shell pointer-events-none z-[2]" style={{ opacity: mistOpacity, background: "linear-gradient(180deg, rgba(232,240,246,0.55), rgba(250,238,210,0.5))" }} aria-hidden />
      <motion.div className="fixed-shell pointer-events-none z-[3] overflow-hidden bg-[#0b1030]" style={{ opacity }} aria-hidden>
        {/* the picture itself, slowly breathing and drifting */}
        <motion.div className="absolute left-0 w-full" style={{ top: 0, height: "114%", y }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/intro/story-bg.webp" alt="" draggable={false} className="lw-drift h-full w-full object-cover" style={{ objectPosition: "50% 45%" }} />
          {/* the same picture again, soft and screened on top, flowing the opposite way like drifting nebula */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/intro/story-bg.webp" alt="" draggable={false} className="lw-flow absolute inset-0 h-full w-full object-cover" style={{ objectPosition: "50% 45%", mixBlendMode: "screen", filter: "blur(9px) brightness(1.15)", opacity: 0.36 }} />
        </motion.div>
        {/* the blue hand glows softly */}
        <div className="lw-glow absolute" style={{ left: "10%", top: "52%", width: "86%", height: "26%", background: "radial-gradient(ellipse at 55% 50%, rgba(110,150,255,0.7), rgba(110,150,255,0) 70%)", mixBlendMode: "screen" }} />
        {/* twinkling stars */}
        {stars.map((b, i) => (<span key={i} className="twinkle absolute rounded-full bg-white" style={{ left: `${b.l}%`, top: `${b.t}%`, width: b.s, height: b.s, animationDuration: `${b.d}s`, animationDelay: `${b.dl}s`, boxShadow: b.s > 2.2 ? "0 0 6px 1px rgba(255,255,255,0.8)" : undefined }} />))}
        {/* shooting stars */}
        {[0, 1].map((i) => (<span key={i} className="lw-shoot absolute block h-px w-[90px]" style={{ left: `${72 + i * 14}%`, top: `${8 + i * 22}%`, background: "linear-gradient(90deg, rgba(255,255,255,0), #fff)", animationDelay: `${i * 6 + 2}s`, animationDuration: `${12 + i * 3}s` }} />))}
        {/* golden dust rising, pink petals falling */}
        {dust.map((b, i) => (<span key={`d${i}`} className="lw-rise absolute rounded-full" style={{ left: `${b.l}%`, bottom: "-3%", width: b.s, height: b.s, background: b.c, boxShadow: "0 0 8px 2px rgba(255,215,106,0.7)", animationDuration: `${b.d}s`, animationDelay: `${b.dl}s`, ["--dx" as string]: `${b.x}px` }} />))}
        {petals.map((b, i) => (<span key={`p${i}`} className="ambient-fall absolute block" style={{ left: `${b.l}%`, top: "-4%", width: b.s, height: b.s * 0.7, background: b.c, borderRadius: "60% 40% 60% 40%", opacity: 0.85, animationDuration: `${b.d}s`, animationDelay: `${b.dl}s`, ["--dx" as string]: `${b.x}px`, ["--r" as string]: `${i * 36}deg` }} />))}
        {/* a soft dark veil keeps the cards and text easy to read */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(8,10,40,0.28) 0%, rgba(8,10,40,0.12) 50%, rgba(8,10,40,0.38) 100%)" }} />
      </motion.div>
    </>
  );
}
