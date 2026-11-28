"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

function Pine({ x, y, s = 1, fill }: { x: number; y: number; s?: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
      <path d="M0 -70 L16 -36 H7 L22 -6 H10 L28 26 H-28 L-10 -6 H-22 L-7 -36 H-16Z" />
      <rect x="-3" y="26" width="6" height="10" />
    </g>
  );
}

const Y = 120; // shift mountains down so the sky has room for the names

function Cloud({ top, dur, delay, w }: { top: string; dur: number; delay: number; w: number }) {
  return (
    <div className="absolute left-0" style={{ top, animation: `drift ${dur}s linear ${delay}s infinite` }}>
      <div className="relative" style={{ width: w, height: w * 0.28 }}>
        <div className="absolute inset-0 rounded-full bg-white/25 blur-xl" />
        <div className="absolute left-1/4 top-[-30%] h-full w-1/2 rounded-full bg-white/25 blur-xl" />
      </div>
    </div>
  );
}

export default function Scene({ sky = true, parallax = true, className = "" }: { sky?: boolean; parallax?: boolean; className?: string }) {
  const { scrollY } = useScroll();
  const k = parallax ? 1 : 0;
  const yFar = useTransform(scrollY, [0, 900], [0, 40 * k]);
  const yMid = useTransform(scrollY, [0, 900], [0, 90 * k]);
  const yNear = useTransform(scrollY, [0, 900], [0, 150 * k]);
  const [flies, setFlies] = useState<{ x: number; y: number; d: number; t: number }[]>([]);
  useEffect(() => {
    setFlies(Array.from({ length: 22 }, () => ({ x: Math.random() * 100, y: 62 + Math.random() * 34, d: Math.random() * 4, t: 3 + Math.random() * 4 })));
  }, []);

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {sky && (
        <>
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, #04121c 0%, #0a2f4a 30%, #25728a 52%, #8fc7b8 66%, #f6dca0 76%)" }} />
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 45% 30% at 68% 64%, rgba(255,223,150,0.75), transparent 70%)" }} />
          <div className="absolute inset-x-0 top-0 h-1/2">
            {Array.from({ length: 45 }).map((_, i) => (
              <span key={i} className="twinkle absolute rounded-full bg-white" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%`, width: 1 + (i % 3), height: 1 + (i % 3), animationDelay: `${(i % 7) * 0.7}s` }} />
            ))}
          </div>
          <Cloud top="14%" dur={90} delay={-20} w={320} />
          <Cloud top="26%" dur={120} delay={-70} w={420} />
          <Cloud top="38%" dur={100} delay={-45} w={260} />
          {/* birds */}
          {[0, 1, 2].map((i) => (
            <motion.svg key={i} viewBox="0 0 32 12" className="absolute h-3 w-8 text-night/70" style={{ top: `${30 + i * 5}%`, left: -40 }} animate={{ x: ["0vw", "115vw"], y: [0, -14, 6, 0] }} transition={{ duration: 28 + i * 6, delay: i * 3, repeat: Infinity, ease: "linear" }}>
              <path d="M0 8 Q8 -2 16 8 Q24 -2 32 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </motion.svg>
          ))}
        </>
      )}

      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6c8fb0" /><stop offset="1" stopColor="#a9c9c8" /></linearGradient>
          <linearGradient id="mid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c6a78" /><stop offset="1" stopColor="#4d9a8e" /></linearGradient>
          <linearGradient id="hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5fae5d" /><stop offset="1" stopColor="#2f7a3f" /></linearGradient>
          <linearGradient id="field" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f9b4a" /><stop offset="1" stopColor="#14502c" /></linearGradient>
        </defs>

        <motion.g style={{ y: yFar }}>
          <g transform={`translate(0 ${Y})`}>
            <path d="M0 560 L120 470 L240 540 L380 400 L520 520 L660 430 L800 540 L960 380 L1120 520 L1260 440 L1440 540 V900 H0Z" fill="url(#far)" />
            <g fill="#fff" opacity="0.92">
              <path d="M350 428 L380 400 L412 432 L395 424 L380 438 L365 424Z" />
              <path d="M928 410 L960 380 L994 414 L976 406 L960 420 L944 406Z" />
              <path d="M640 448 L660 430 L682 450 L668 444 L660 454 L650 444Z" />
              <path d="M1240 458 L1260 440 L1282 460 L1270 454 L1260 464 L1250 454Z" />
            </g>
          </g>
        </motion.g>

        <motion.g style={{ y: yMid }}>
          <g transform={`translate(0 ${Y})`}>
            <path d="M0 640 L160 520 L300 620 L470 480 L640 640 L820 540 L1000 650 L1180 500 L1330 610 L1440 560 V900 H0Z" fill="url(#mid)" />
            <path d="M440 506 L470 480 L500 510 L482 504 L470 518 L458 504Z M1152 524 L1180 500 L1208 528 L1192 522 L1180 534 L1166 522Z" fill="#eaf6f4" opacity="0.9" />
            {[[90, 660], [130, 668], [240, 650], [560, 690], [610, 686], [900, 680], [1050, 690], [1260, 650], [1310, 660], [1400, 640]].map(([x, y], i) => (
              <Pine key={i} x={x} y={y} s={0.7 + (i % 3) * 0.12} fill="#14463f" />
            ))}
          </g>
        </motion.g>

        <motion.g style={{ y: yNear }}>
          <g transform={`translate(0 ${Y})`}>
            <path d="M0 760 Q240 680 480 740 T960 720 T1440 730 V900 H0Z" fill="url(#hill)" />
            {[[70, 740], [150, 752], [330, 734], [1100, 730], [1230, 724], [1350, 726]].map(([x, y], i) => (
              <Pine key={i} x={x} y={y} s={1 + (i % 3) * 0.18} fill="#0f3d2c" />
            ))}
            <path d="M0 830 Q360 770 720 815 T1440 800 V900 H0Z" fill="url(#field)" />
          </g>
          {/* swaying grass */}
          <g transform={`translate(0 ${Y})`} stroke="#8fe08a" strokeWidth="3" strokeLinecap="round" fill="none">
            {Array.from({ length: 60 }).map((_, i) => {
              const x = 12 + i * 24;
              const y = 842 + ((i * 17) % 40);
              return <path key={i} className="sway" style={{ animationDelay: `${(i % 9) * 0.4}s`, transformBox: "fill-box" }} d={`M${x} ${y} q-4 -22 2 -40`} />;
            })}
          </g>
        </motion.g>
      </svg>

      {/* fireflies */}
      {flies.map((f, i) => (
        <motion.span key={i} className="absolute h-1.5 w-1.5 rounded-full bg-yellow-200 shadow-[0_0_10px_3px_rgba(253,240,150,0.9)]" style={{ left: `${f.x}%`, top: `${f.y}%` }} animate={{ x: [0, 30, -20, 0], y: [0, -26, 12, 0], opacity: [0.2, 1, 0.3, 1, 0.2] }} transition={{ duration: f.t, delay: f.d, repeat: Infinity, ease: "easeInOut" }} />
      ))}
    </div>
  );
}
