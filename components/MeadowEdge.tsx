"use client";
import { motion } from "framer-motion";
import { Bunny } from "./Rabbits";

// A strip of meadow along the bottom of the screen where bunnies hop back and forth — always in view while scrolling.
export default function MeadowEdge({ show }: { show: boolean }) {
  return (
    <motion.div className="fixed-shell pointer-events-none z-[15]" style={{ top: "auto", bottom: "min(5.2cqw, 26px)", height: "11svw", maxHeight: 56 }} initial={{ opacity: 0 }} animate={{ opacity: show ? 1 : 0 }} transition={{ duration: 1.5 }} aria-hidden>
      <svg viewBox="0 0 400 70" preserveAspectRatio="xMidYMax meet" className="absolute bottom-0 left-0 h-full w-full overflow-visible">
        <path d="M0 70 V62 Q50 52 100 60 T200 58 T300 60 T400 56 V70Z" fill="#6fae5a" opacity="0.9" />
        <path d="M0 70 V66 Q60 60 120 65 T240 64 T400 62 V70Z" fill="#4f9449" />
        {Array.from({ length: 28 }, (_, i) => (<path key={i} d={`M${6 + i * 14.2} 68 q-1.4 -${5 + (i % 3) * 2} 0.8 -${8 + (i % 4) * 2}`} stroke="#3f8a3e" strokeWidth="1.6" fill="none" strokeLinecap="round" />))}
        {[[40, 64, "#ff9fb2"], [96, 66, "#ffd23f"], [172, 65, "#ffffff"], [250, 66, "#ff9fb2"], [318, 64, "#ffd23f"], [372, 66, "#ffffff"]].map(([x, y, c], i) => (<circle key={i} cx={x as number} cy={y as number} r="2.4" fill={c as string} />))}
        <Bunny x={30} y={63} dist={300} dur={34} hop={0.8} scale={0.85} />
      </svg>
    </motion.div>
  );
}
