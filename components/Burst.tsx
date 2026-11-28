"use client";
import { motion } from "framer-motion";

const colors = ["#ffd166", "#ff9f1c", "#ef476f", "#f6dc94", "#ffffff"];

function Firework({ x, y, delay }: { x: string; y: string; delay: number }) {
  return (
    <div className="absolute" style={{ left: x, top: y }}>
      {Array.from({ length: 22 }).map((_, i) => {
        const a = (i / 22) * Math.PI * 2;
        const r = 90 + (i % 3) * 30;
        return (
          <motion.span
            key={i}
            className="absolute h-2 w-2 rounded-full"
            style={{ background: colors[i % colors.length], boxShadow: `0 0 10px ${colors[i % colors.length]}` }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{ x: Math.cos(a) * r, y: Math.sin(a) * r + 30, opacity: 0, scale: 0.2 }}
            transition={{ duration: 1.6, delay, ease: "easeOut" }}
          />
        );
      })}
    </div>
  );
}

export default function Burst() {
  return (
    <div className="pointer-events-none fixed-shell z-[60] overflow-hidden" aria-hidden>
      <Firework x="50%" y="40%" delay={0.1} />
      <Firework x="22%" y="30%" delay={0.5} />
      <Firework x="78%" y="32%" delay={0.8} />
      <Firework x="35%" y="60%" delay={1.1} />
      <Firework x="68%" y="58%" delay={1.4} />
    </div>
  );
}
