"use client";
import { motion } from "framer-motion";

// two tiny gold silhouettes holding hands, with a heart floating above
export default function Silhouette({ className = "" }: { className?: string }) {
  return (
    <motion.div
      className={`pointer-events-none relative ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      aria-label="Abhishek and Stuti holding hands"
    >
      <motion.span className="absolute left-1/2 -top-7 -translate-x-1/2 text-2xl text-pink-300 drop-shadow-[0_0_10px_rgba(255,150,180,0.9)]" animate={{ y: [0, -8, 0], scale: [1, 1.15, 1] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}>♥</motion.span>
      <svg viewBox="0 0 120 130" className="h-[clamp(96px,14svh,140px)] w-auto drop-shadow-[0_0_14px_rgba(242,199,92,0.55)]">
        <defs>
          <linearGradient id="gold-sil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3c4" /><stop offset="1" stopColor="#d9a93a" /></linearGradient>
        </defs>
        <g fill="url(#gold-sil)" stroke="url(#gold-sil)">
          {/* bride: veil, head, flowing dress */}
          <path d="M26 30 C26 12 46 12 46 30 L50 52 L22 52Z" opacity="0.55" stroke="none" />
          <circle cx="36" cy="26" r="9" stroke="none" />
          <path d="M36 36 C28 52 24 84 12 124 L60 124 C48 84 44 52 36 36Z" stroke="none" />
          {/* groom: turban, head, sherwani, legs */}
          <ellipse cx="86" cy="13" rx="12" ry="7" stroke="none" />
          <circle cx="86" cy="20" r="9" stroke="none" />
          <path d="M72 32 L100 32 L102 100 L70 100Z" stroke="none" />
          <rect x="74" y="98" width="9" height="26" stroke="none" />
          <rect x="89" y="98" width="9" height="26" stroke="none" />
          {/* joined hands */}
          <path d="M44 50 Q58 62 66 76 M72 48 Q64 62 66 76" fill="none" strokeWidth="4" strokeLinecap="round" />
        </g>
      </svg>
    </motion.div>
  );
}
