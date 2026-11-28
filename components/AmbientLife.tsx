"use client";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useState } from "react";

type Bit = { l: number; s: number; d: number; t: number; x: number; c: string; r: number };

// Gentle things that move behind the page: slow clouds, birds gliding across, and a few petals and leaves
// drifting down. Quiet on purpose — low opacity, slow, and never over the text.
export default function AmbientLife({ night }: { night: MotionValue<number> }) {
  const day = useTransform(night, (v) => 1 - v);
  const [bits, setBits] = useState<Bit[]>([]);
  useEffect(() => {
    const cols = ["#f4b6c2", "#ffffff", "#ffd7a0", "#a9d68f", "#ffe3a0"];
    setBits(Array.from({ length: 14 }, (_, i) => ({ l: Math.random() * 100, s: 7 + Math.random() * 7, d: 26 + Math.random() * 22, t: -Math.random() * 40, x: (Math.random() - 0.5) * 120, c: cols[i % cols.length], r: Math.random() * 360 })));
  }, []);
  return (
    <motion.div className="fixed-shell pointer-events-none z-[1] overflow-hidden" style={{ opacity: day }} aria-hidden>
      {/* clouds drifting across */}
      {[{ t: "9%", w: 46, d: 85, o: 0.55, dl: -20 }, { t: "34%", w: 36, d: 110, o: 0.4, dl: -60 }, { t: "62%", w: 52, d: 130, o: 0.35, dl: -90 }].map((c, i) => (
        <div key={i} className="ambient-cloud absolute left-0" style={{ top: c.t, width: `${c.w}%`, opacity: c.o, animationDuration: `${c.d}s`, animationDelay: `${c.dl}s` }}>
          <div className="relative" style={{ paddingBottom: "34%" }}>
            <div className="absolute inset-x-[4%] bottom-0 h-[38%] rounded-full bg-white blur-md" />
            <div className="absolute bottom-[18%] left-[10%] h-[52%] w-[34%] rounded-full bg-white blur-md" />
            <div className="absolute bottom-[22%] left-[34%] h-[66%] w-[36%] rounded-full bg-white blur-md" />
            <div className="absolute bottom-[16%] right-[8%] h-[46%] w-[30%] rounded-full bg-white blur-md" />
          </div>
        </div>
      ))}
      {/* birds gliding */}
      {[0, 1, 2].map((i) => (
        <svg key={i} viewBox="0 0 32 12" className="ambient-bird absolute left-0 text-[#5b4a3a]" style={{ top: `${14 + i * 17}%`, width: 22 - i * 3, animationDuration: `${46 + i * 14}s`, animationDelay: `${-i * 17}s`, opacity: 0.55 }}>
          <path className="ambient-wing" d="M0 8 Q8 -2 16 8 Q24 -2 32 8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" style={{ animationDelay: `${i * 0.2}s` }} />
        </svg>
      ))}
      {/* petals and leaves, falling slowly */}
      {bits.map((b, i) => (
        <span key={i} className="ambient-fall absolute block" style={{ left: `${b.l}%`, top: "-4%", width: b.s, height: b.s * 0.7, background: b.c, borderRadius: "60% 40% 60% 40%", opacity: 0.7, animationDuration: `${b.d}s`, animationDelay: `${b.t}s`, ["--dx" as string]: `${b.x}px`, ["--r" as string]: `${b.r}deg` }} />
      ))}
    </motion.div>
  );
}
