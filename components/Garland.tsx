"use client";
import { motion } from "framer-motion";

// hanging fairy lights
export default function Garland({ count = 16 }: { count?: number }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-between px-1" aria-hidden>
      {Array.from({ length: count }).map((_, i) => {
        const len = 30 + ((i * 37) % 80);
        return (
          <motion.div key={i} className="flex origin-top flex-col items-center" animate={{ rotate: [-3, 3, -3] }} transition={{ duration: 4 + (i % 4) * 0.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}>
            <div className="w-px bg-white/30" style={{ height: len }} />
            <span className="twinkle -mt-0.5 block h-3 w-3 rounded-full bg-yellow-100 shadow-[0_0_14px_5px_rgba(255,224,140,0.75)]" style={{ animationDelay: `${(i % 5) * 0.6}s` }} />
          </motion.div>
        );
      })}
    </div>
  );
}
