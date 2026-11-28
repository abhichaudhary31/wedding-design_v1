"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

type Petal = { id: number; left: number; size: number; delay: number; dur: number; drift: number; hue: string };

export default function Petals({ count = 28 }: { count?: number }) {
  const [petals, setPetals] = useState<Petal[]>([]);
  useEffect(() => {
    const hues = ["#9be29b", "#6fcf97", "#ffffff", "#fdf0c4", "#ffb3c1", "#bfe8ff"];
    setPetals(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 10 + Math.random() * 16,
        delay: Math.random() * 10,
        dur: 9 + Math.random() * 9,
        drift: (Math.random() - 0.5) * 220,
        hue: hues[Math.floor(Math.random() * hues.length)],
      }))
    );
  }, [count]);

  return (
    <div className="pointer-events-none fixed-shell z-20 overflow-hidden" aria-hidden>
      {petals.map((p) => (
        <motion.span
          key={p.id}
          className="absolute block rounded-[60%_40%_60%_40%]"
          style={{ left: `${p.left}%`, top: -40, width: p.size, height: p.size * 0.75, background: p.hue, opacity: 0.85 }}
          animate={{ y: ["0svh", "112svh"], x: [0, p.drift], rotate: [0, 540] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: "linear" }}
        />
      ))}
    </div>
  );
}
