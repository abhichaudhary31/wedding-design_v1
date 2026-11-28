"use client";
import { AnimatePresence, animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { Abhishek, Stuti, type Arm, type ArmL, type Mood } from "./People";

// flight path of the heart, in % of the window: Stuti's raised hand → over the valley → Abhishek's raised hand
const P0 = [24, 21], P1 = [50, -12], P2 = [77, 43], CHEST = [82.5, 54];
const bez = (t: number, i: 0 | 1) => (1 - t) ** 2 * P0[i] + 2 * (1 - t) * t * P1[i] + t * t * P2[i];

function Heart({ size = 1, color = "#ff4f7b" }: { size?: number; color?: string }) {
  return (
    <svg viewBox="0 0 32 30" style={{ width: `${size}em`, height: `${size * 0.94}em`, overflow: "visible", filter: "drop-shadow(0 0 0.25em rgba(255,90,130,0.8))" }} aria-hidden>
      <path d="M16 28 C-6 12 4 -2 16 8 C28 -2 38 12 16 28Z" fill={color} stroke="#c2185b" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M8 8 Q10 4 14 6" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity="0.75" />
    </svg>
  );
}

// a little heart that trails behind the big one, a moment later along the same path
function Trail({ t, lag, size }: { t: ReturnType<typeof useMotionValue<number>>; lag: number; size: number }) {
  const left = useTransform(t, (v) => `${bez(Math.max(0, Math.min(1, v - lag)), 0)}%`);
  const top = useTransform(t, (v) => `${bez(Math.max(0, Math.min(1, v - lag)), 1)}%`);
  const opacity = useTransform(t, (v) => (v - lag <= 0.01 || v >= 0.995 ? 0 : 0.85 - lag * 3));
  return <motion.span className="pointer-events-none absolute z-20" style={{ left, top, opacity, x: "-50%", y: "-50%", fontSize: "calc(2.6cqw)" }}><Heart size={size} color="#ff8fb0" /></motion.span>;
}

export default function HeartWindow() {
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { amount: 0.5 });
  const t = useMotionValue(0);
  const [phase, setPhase] = useState<"idle" | "throw" | "fly" | "caught">("idle");
  const [armS, setArmS] = useState<ArmL>("down");
  const [armA, setArmA] = useState<Arm>("down");
  const [moodS, setMoodS] = useState<Mood>("smile");
  const [moodA, setMoodA] = useState<Mood>("smile");
  const [burst, setBurst] = useState(0);
  const [say, setSay] = useState<string | null>(null);
  const busy = useRef(false);
  const alive = useRef(true);
  const wake = useRef<(() => void) | null>(null);

  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  const sleep = (ms: number) => new Promise<void>((r) => { const id = setTimeout(r, ms); wake.current = () => { clearTimeout(id); r(); }; });

  const cycle = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    t.set(0);
    // Stuti winds up
    setPhase("throw"); setArmS("up"); setMoodS("wink"); setSay("For you! 💖");
    await sleep(900); if (!alive.current) return;
    // …and sends the heart flying
    setPhase("fly"); setSay(null);
    setArmA("up"); setMoodA("shock");            // Abhishek sees it coming and reaches up
    await animate(t, 1, { duration: 2.6, ease: [0.4, 0.05, 0.6, 0.95] });
    if (!alive.current) return;
    // caught!
    setPhase("caught"); setMoodA("laugh"); setMoodS("laugh"); setArmS("down"); setBurst((b) => b + 1); setSay("Got it! 😍");
    await sleep(1500); if (!alive.current) return;
    setArmA("down"); setMoodA("smile"); setMoodS("smile"); setSay(null);
    await sleep(900);
    setPhase("idle");
    busy.current = false;
  }, [t]);

  // play on loop while the window is on screen
  useEffect(() => {
    if (!inView) return;
    let dead = false;
    (async () => {
      await sleep(700);
      while (!dead && alive.current) {
        await cycle();
        await sleep(2200);          // a tap during this pause sends the next heart right away
      }
    })();
    return () => { dead = true; wake.current?.(); busy.current = false; };
  }, [inView, cycle]);

  const hx = useTransform(t, (v) => `${bez(v, 0)}%`);
  const hy = useTransform(t, (v) => `${bez(v, 1)}%`);
  const hs = useTransform(t, [0, 0.08, 0.5, 1], [0.2, 1.25, 1.1, 1]);
  const hr = useTransform(t, [0, 1], [-18, 14]);

  return (
    <div className="mx-auto max-w-md">
      {/* the window: wooden frame, shutters and a sill, like the carved windows of a Kumaoni house */}
      <div className="relative rounded-[1.4rem] p-[2.4cqw] shadow-[0_14px_30px_rgba(60,34,12,0.45)]" style={{ background: "linear-gradient(145deg,#a9733a 0%,#6b4423 45%,#4d2c10 100%)" }}>
        <div className="relative rounded-[1rem] border-2 border-[#f2c75c]/80 p-[1.2cqw]" style={{ background: "#3a2410" }}>
          <div ref={box} role="img" aria-label="Stuti on the hill sends a heart across the valley and Abhishek catches it" onClick={() => { if (!busy.current) wake.current?.(); }} className="relative overflow-hidden rounded-[0.7rem]" style={{ aspectRatio: "5 / 4", containerType: "inline-size", cursor: "pointer" }}>
            {/* the scene */}
            <svg viewBox="0 0 500 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
              <defs>
                <linearGradient id="hw-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6bbcec" /><stop offset="0.5" stopColor="#bfe3f0" /><stop offset="1" stopColor="#f8eed2" /></linearGradient>
                <linearGradient id="hw-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fc46a" /><stop offset="1" stopColor="#3f8f4d" /></linearGradient>
                <linearGradient id="hw-land" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd07a" /><stop offset="1" stopColor="#4a9a52" /></linearGradient>
                <radialGradient id="hw-sun" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#fffbe8" stopOpacity="0.95" /><stop offset="1" stopColor="#fff0b8" stopOpacity="0" /></radialGradient>
              </defs>
              <rect width="500" height="400" fill="url(#hw-sky)" />
              <circle cx="262" cy="120" r="110" fill="url(#hw-sun)" />
              {[[70, 50, 1, 20, 0], [330, 70, 0.8, 26, -8], [440, 120, 0.9, 23, -14], [200, 28, 0.7, 30, -5]].map(([x, y, s, d, dl], i) => (
                <g key={i} transform={`translate(${x} ${y}) scale(${s})`} opacity="0.95"><g className="hw-cloud" style={{ animationDuration: `${d}s`, animationDelay: `${dl}s` }}><ellipse cx="0" cy="8" rx="44" ry="9" fill="#cfe0f0" /><circle cx="-16" cy="-2" r="16" fill="#fff" /><circle cx="8" cy="-8" r="20" fill="#fff" /><circle cx="28" cy="0" r="14" fill="#fff" /></g></g>
              ))}
              {/* far Himalaya */}
              <path d="M150 300 L205 215 L240 255 L290 190 L340 250 L385 205 L440 262 L500 232 V300Z" fill="#9fb8d4" />
              <path d="M290 190 L274 214 L288 209 L296 222 L306 208Z M205 215 L192 234 L204 230 L212 240Z" fill="#fff" opacity="0.95" />
              <path d="M200 300 Q300 262 400 286 T500 276 V300Z" fill="#7fb09a" opacity="0.8" />
              {/* the valley between the hill and the land: a stream */}
              <path d="M205 300 Q240 330 262 400 H340 Q300 340 280 300Z" fill="#8fd3ea" opacity="0.75" />
              {/* the hill (Stuti) and the land (Abhishek) */}
              <path d="M0 400 V240 C40 202 70 188 100 188 C140 188 170 214 214 262 C238 288 262 300 300 300 H500 V400Z" fill="url(#hw-hill)" />
              <path d="M300 300 H500 V400 H250 Q290 340 300 300Z" fill="url(#hw-land)" />
              <path d="M0 400 V240 C40 202 70 188 100 188 C140 188 170 214 214 262 C238 288 262 300 300 300 H500" fill="none" stroke="#a6dc8a" strokeWidth="4" />
              {/* pines and a little hut on the hill */}
              {[[22, 238, 0.8], [46, 220, 0.64], [168, 226, 0.62]].map(([x, y, s], i) => (
                <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><rect x="-3" y="-4" width="6" height="20" fill="#4a3220" />{[[-60, 30], [-40, 24], [-22, 18]].map(([yy, w], k) => (<path key={k} d={`M0 ${yy - 20} L${w} ${yy + 14} L${-w} ${yy + 14}Z`} fill={k % 2 ? "#2b6e48" : "#1f5a3c"} />))}</g>
              ))}
              {/* flowers along both banks */}
              {Array.from({ length: 22 }, (_, i) => { const x = 8 + i * 22.5, onHill = x < 230; const y = onHill ? 380 - (x < 100 ? (100 - x) * 0.18 : 0) : 340 + (i % 3) * 18; return (<circle key={i} cx={x} cy={y + (i % 2) * 8} r={2.4 + (i % 3) * 0.6} fill={["#ffd23f", "#ffffff", "#ff9fb2", "#ffb347"][i % 4]} />); })}
            </svg>

            {/* Stuti on the hill, Abhishek on the land (both turned toward each other) */}
            <div className="absolute" style={{ left: "13.4%", top: "17.5%", height: "30%", transform: "scaleX(-1)", transformOrigin: "50% 100%" }}>
              <Stuti hands="free" armL={armS} mood={moodS} />
              <div className="absolute -bottom-[2%] left-1/2 h-[4%] w-[80%] -translate-x-1/2 rounded-full bg-black/25 blur-sm" />
            </div>
            <div className="absolute" style={{ left: "76%", top: "40.5%", height: "34.5%", transform: "scaleX(-1)", transformOrigin: "50% 100%" }}>
              <Abhishek hands="free" arm={armA} mood={moodA} />
              <div className="absolute -bottom-[2%] left-1/2 h-[4%] w-[80%] -translate-x-1/2 rounded-full bg-black/25 blur-sm" />
            </div>

            {/* the heart in flight, with a trail */}
            {phase === "fly" && [0.07, 0.14, 0.21, 0.28].map((lag, i) => (<Trail key={i} t={t} lag={lag} size={1 - i * 0.16} />))}
            {(phase === "throw" || phase === "fly") && (
              <motion.span className="pointer-events-none absolute z-30" style={{ left: phase === "throw" ? `${P0[0]}%` : hx, top: phase === "throw" ? `${P0[1]}%` : hy, x: "-50%", y: "-50%", scale: phase === "throw" ? 0.2 : hs, rotate: phase === "throw" ? -18 : hr, fontSize: "calc(7cqw)" }} animate={phase === "throw" ? { scale: [0.2, 1.2] } : undefined} transition={{ duration: 0.8 }}>
                <motion.span className="block" animate={{ scale: [1, 1.18, 1] }} transition={{ duration: 0.5, repeat: Infinity }}><Heart size={1} /></motion.span>
              </motion.span>
            )}
            {/* caught: it settles at his chest and pulses */}
            {phase === "caught" && (
              <motion.span className="pointer-events-none absolute z-30" style={{ left: `${P2[0]}%`, top: `${P2[1]}%`, x: "-50%", y: "-50%", fontSize: "calc(7cqw)" }} animate={{ left: `${CHEST[0]}%`, top: `${CHEST[1]}%`, scale: [1.2, 0.8, 1.1, 0.9, 1] }} transition={{ duration: 1.1 }}>
                <Heart size={1} />
              </motion.span>
            )}
            {/* little hearts float up when he catches it */}
            <AnimatePresence>
              {phase === "caught" && Array.from({ length: 9 }, (_, i) => (
                <motion.span key={`${burst}-${i}`} className="pointer-events-none absolute z-20" style={{ left: `${CHEST[0] - 2}%`, top: `${CHEST[1] - 6}%`, fontSize: "calc(3.4cqw)" }} initial={{ opacity: 1, x: 0, y: 0, scale: 0.4 }} animate={{ opacity: 0, x: `${(i - 4) * 3.2}cqw`, y: `${-12 - (i % 3) * 5}cqw`, scale: 1 }} transition={{ duration: 1.7, ease: "easeOut", delay: i * 0.05 }}>
                  <Heart size={1} color={i % 2 ? "#ff8fb0" : "#ff4f7b"} />
                </motion.span>
              ))}
            </AnimatePresence>

            {/* speech bubble */}
            <AnimatePresence>
              {say && (
                <motion.div key={say} className="pointer-events-none absolute z-40 rounded-2xl bg-white px-[2.4cqw] py-[1.2cqw] font-semibold text-[#3a2410] shadow-lg" style={{ left: phase === "caught" ? "58%" : "6%", top: phase === "caught" ? "30%" : "3%", fontSize: "3.6cqw" }} initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.4 }} transition={{ type: "spring", stiffness: 300, damping: 16 }}>
                  {say}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        {/* window sill with a flower box */}
        <div className="pointer-events-none absolute inset-x-[-1.4cqw] bottom-[-2.2cqw] flex items-end justify-around rounded-md px-[4cqw] pb-0.5 pt-1 shadow-[0_6px_10px_rgba(40,20,5,0.4)]" style={{ background: "linear-gradient(180deg,#8a5a2b,#4d2c10)", height: "3.6cqw" }}>
          {["#ff9f1c", "#f7a8b8", "#ffffff", "#ffbf47", "#ff8fa3", "#ffffff", "#ff9f1c"].map((c, i) => (<span key={i} className="block rounded-full" style={{ width: "3.2cqw", height: "3.2cqw", background: c, marginTop: "-3cqw", boxShadow: "0 0 0 0.5cqw #3f8a3e" }} />))}
        </div>
      </div>
      <p className="mt-8 text-center italic text-[#fff0cf]" style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "1.15rem", fontWeight: 600, textShadow: "0 1px 8px rgba(5,8,30,0.95), 0 0 14px rgba(5,8,30,0.7)" }}>From the hills to the plains, a heart finds its way.</p>
      <p className="mt-1 text-center text-xs font-semibold uppercase tracking-[0.3em] text-[#f1dbb2]" style={{ textShadow: "0 1px 8px rgba(5,8,30,0.95)" }}>Tap to send another</p>
    </div>
  );
}
