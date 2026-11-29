"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

// The cover is a sealed envelope. One wax seal marked OPEN.
// Idle: the envelope floats, gold dust twinkles and petals drift past; the seal pulses with rings of light.
// On tap: the seal shatters, a burst of sparks and petals flies out, the flap flips up in 3D, the invitation card slides out of the
// envelope and swells toward you until it fills the screen — and the envelope tumbles away beneath it, revealing the opening.
// (Phones only allow sound after a tap, so this tap also starts the music.)
const E = [0.65, 0, 0.3, 1] as const;
const FLAP_H = 54;   // % of the screen height the flap reaches down to (its tip, where the seal sits)

const SHARDS = [[-120, -90, -240], [130, -70, 200], [-150, 40, -300], [140, 90, 260], [-30, 150, 120], [40, -140, -150], [-80, 120, -200]] as const;
const SPARKS = Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * Math.PI * 2, d = 120 + (i % 4) * 55; return { x: Math.cos(a) * d, y: Math.sin(a) * d, c: ["#ffe08a", "#ff9fb2", "#ffffff", "#f2c75c"][i % 4], s: 5 + (i % 3) * 3 }; });

export default function EnterGate({ open, onEnter }: { open: boolean; onEnter: () => void }) {
  const [dust, setDust] = useState<{ l: number; t: number; s: number; d: number; dl: number; c: string }[]>([]);
  useEffect(() => { const r = Math.random; setDust(Array.from({ length: 30 }, () => ({ l: r() * 100, t: r() * 100, s: 2 + r() * 4, d: 2 + r() * 4, dl: -r() * 6, c: ["#f2c75c", "#fff3c4", "#e2a63a"][Math.floor(r() * 3)] }))); }, []);

  return (
    <AnimatePresence>
      {!open && (
        <motion.button
          key="gate"
          type="button"
          onClick={onEnter}
          aria-label="Open the invitation"
          className="fixed-shell z-[80] overflow-hidden"
          style={{ cursor: "pointer", background: "transparent", perspective: 1600 }}
          exit={{ transition: { duration: 3.4 } }}
        >
          {/* everything floats and breathes a little, like the envelope is held in the air */}
          <motion.div className="absolute inset-0" animate={{ y: [0, -7, 0], rotate: [-0.35, 0.35, -0.35], scale: [1, 1.012, 1] }} transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}>
            {/* the inside of the envelope */}
            <motion.div className="absolute inset-0" style={{ background: "linear-gradient(180deg,#7a1424,#4a0a15)" }} exit={{ y: "112%", rotate: 4 }} transition={{ duration: 1.5, delay: 1.45, ease: E }}>
              <div className="absolute inset-0" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'><path d='M20 4 L36 20 L20 36 L4 20Z' fill='none' stroke='%23f2c75c' stroke-opacity='.22' stroke-width='1'/><circle cx='20' cy='20' r='1.6' fill='%23f2c75c' fill-opacity='.4'/></svg>\")" }} />
            </motion.div>

            {/* the invitation card inside: it slides out and swells toward the viewer */}
            <motion.div
              className="absolute left-1/2 z-[1] rounded-[10px]"
              style={{ top: "30%", width: "76%", height: "58%", marginLeft: "-38%", background: "linear-gradient(180deg,#fffaf0,#f5e8c8)", border: "2px solid #d9a93a", boxShadow: "0 0 0 6px rgba(255,248,230,0.9), 0 0 0 7px #d9a93a, 0 20px 40px rgba(0,0,0,0.45)" }}
              exit={{ y: ["0%", "-62%", "-62%"], scale: [1, 1, 3.6], opacity: [1, 1, 0], transition: { duration: 1.9, delay: 0.7, times: [0, 0.45, 1], ease: "easeInOut" } }}
            >
              <div className="absolute inset-[10px] rounded-[6px]" style={{ border: "1px solid rgba(184,134,43,0.6)" }} />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center" style={{ color: "#c2570c", fontSize: "3.4rem", lineHeight: 1, textShadow: "0 0 18px rgba(255,200,80,0.8)" }}>✿</div>
            </motion.div>

            {/* the front of the envelope: only the three folds, so the card can rise out between them and the flap */}
            <motion.div className="absolute inset-0 z-[2]" exit={{ y: "112%", rotate: -3 }} transition={{ duration: 1.5, delay: 1.5, ease: E }}>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
                <defs>
                  <linearGradient id="env-l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d8c6a0" /><stop offset="1" stopColor="#f3e6c8" /></linearGradient>
                  <linearGradient id="env-r" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#d8c6a0" /><stop offset="1" stopColor="#f3e6c8" /></linearGradient>
                  <linearGradient id="env-b" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#e9d8b2" /><stop offset="1" stopColor="#f8eed6" /></linearGradient>
                </defs>
                <polygon points={`0,0 50,${FLAP_H} 0,100`} fill="url(#env-l)" />
                <polygon points={`100,0 50,${FLAP_H} 100,100`} fill="url(#env-r)" />
                <polygon points={`0,100 50,${FLAP_H} 100,100`} fill="url(#env-b)" />
                <g fill="none" stroke="#b8975a" strokeWidth="0.35" vectorEffect="non-scaling-stroke">
                  <line x1="0" y1="0" x2="50" y2={FLAP_H} /><line x1="100" y1="0" x2="50" y2={FLAP_H} />
                  <line x1="0" y1="100" x2="50" y2={FLAP_H} /><line x1="100" y1="100" x2="50" y2={FLAP_H} />
                </g>
              </svg>
              <div className="absolute" style={{ inset: 14, border: "1.5px solid rgba(184,134,43,0.75)", borderRadius: 4 }} />
              <div className="absolute" style={{ inset: 21, border: "1px solid rgba(184,134,43,0.4)", borderRadius: 3 }} />
              {/* a slow shimmer of light sweeping over the paper */}
              <div className="gate-sheen2" />
            </motion.div>

            {/* the flap */}
            <motion.div
              className="absolute inset-x-0 top-0 z-[3]"
              style={{ height: `${FLAP_H}%`, transformOrigin: "50% 0%", transformStyle: "preserve-3d", filter: "drop-shadow(0 10px 14px rgba(60,30,10,0.35))" }}
              exit={{ rotateX: -182, transition: { duration: 1, delay: 0.32, ease: [0.3, 1.25, 0.5, 1] } }}
            >
              <div className="absolute inset-0" style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", background: "linear-gradient(180deg,#fbf3e0 0%,#efe0c0 100%)", backfaceVisibility: "hidden" }} />
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" style={{ backfaceVisibility: "hidden" }} aria-hidden>
                <polygon points="0,0 100,0 50,100" fill="none" stroke="#b8862b" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
                <polygon points="6,0 94,0 50,90" fill="none" stroke="#b8862b" strokeWidth="0.3" strokeOpacity="0.6" vectorEffect="non-scaling-stroke" />
              </svg>
              {/* Ganesh ji in gold leaf, above the seal: the line-art is used as a stencil, filled with a metallic gold gradient */}
              <div className="pointer-events-none absolute left-1/2" style={{ top: "7%", height: "48%", aspectRatio: "276 / 400", transform: "translateX(-50%)", backfaceVisibility: "hidden" }} aria-hidden>
                <div className="absolute rounded-full" style={{ inset: "-14% -22%", background: "radial-gradient(circle, rgba(226,176,74,0.28) 0%, rgba(226,176,74,0) 68%)" }} />
                <div className="absolute inset-0" style={{ WebkitMaskImage: "url(/intro/ganesh-line.webp)", maskImage: "url(/intro/ganesh-line.webp)", WebkitMaskSize: "contain", maskSize: "contain", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat", WebkitMaskPosition: "center", maskPosition: "center", background: "linear-gradient(150deg,#fff0b0 0%,#e8b94e 30%,#b8862b 55%,#f3d57c 78%,#c9962f 100%)", filter: "drop-shadow(0 1px 0 rgba(255,250,225,0.9)) drop-shadow(0 2px 3px rgba(110,64,10,0.5))" }} />
              </div>
              <div className="absolute inset-0" style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", background: "linear-gradient(180deg,#7a1424,#4f0b17)", transform: "rotateX(180deg)", backfaceVisibility: "hidden" }} />
            </motion.div>

            {/* drifting gold dust */}
            <div className="pointer-events-none absolute inset-0 z-[4]">
              {dust.map((p, i) => (<span key={i} className="twinkle absolute rounded-full" style={{ left: `${p.l}%`, top: `${p.t}%`, width: p.s, height: p.s, background: p.c, boxShadow: `0 0 ${p.s * 2}px ${p.s * 0.6}px ${p.c}`, animationDuration: `${p.d}s`, animationDelay: `${p.dl}s` }} />))}
            </div>
          </motion.div>

          {/* petals drifting across the cover */}
          <div className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
            {dust.slice(0, 10).map((p, i) => (<span key={i} className="shower-fall absolute block" style={{ left: `${p.l}%`, top: "-6%", width: 12 + (i % 3) * 4, height: 9 + (i % 3) * 3, background: ["#ffb3c1", "#ffd7a0", "#ffffff"][i % 3], borderRadius: "60% 40% 60% 40%", opacity: 0.85, animationDuration: `${12 + (i % 4) * 3}s`, animationDelay: `${-i * 1.6}s`, ["--dx" as string]: `${(i % 2 ? 1 : -1) * 70}px`, ["--r" as string]: `${i * 40}deg` }} />))}
          </div>

          {/* the wax seal: the one and only control */}
          <div className="absolute left-1/2 z-[6]" style={{ top: `${FLAP_H}%`, width: 0, height: 0 }}>
            {/* rings of light spreading out from the seal */}
            {[0, 1].map((i) => (<motion.span key={i} className="absolute rounded-full" style={{ left: -66, top: -66, width: 132, height: 132, border: "2px solid rgba(255,214,150,0.7)" }} animate={{ scale: [1, 2.2], opacity: [0.7, 0] }} exit={{ opacity: 0, transition: { duration: 0.2 } }} transition={{ duration: 2.6, repeat: Infinity, delay: i * 1.3, ease: "easeOut" }} />))}

            {/* pieces of the seal that fly apart when it breaks */}
            {SHARDS.map(([x, y, r], i) => (<motion.span key={i} className="absolute" style={{ left: -16 + (i % 3) * 8, top: -16 + (i % 2) * 10, width: 34, height: 30, background: "radial-gradient(circle at 35% 28%, #e0394a, #8a0f20)", clipPath: "polygon(10% 0, 100% 20%, 80% 100%, 0 75%)", opacity: 0 }} exit={{ x, y: [0, y - 40, y + 260], rotate: r, opacity: [1, 1, 0], transition: { duration: 1.2, ease: "easeOut" } }} />))}
            {/* a burst of sparks and petals */}
            {SPARKS.map((p, i) => (<motion.span key={`s${i}`} className="absolute rounded-full" style={{ left: -p.s / 2, top: -p.s / 2, width: p.s, height: p.s, background: p.c, boxShadow: `0 0 ${p.s * 2}px ${p.c}`, opacity: 0 }} exit={{ x: p.x, y: p.y, opacity: [1, 1, 0], scale: [0.4, 1.3, 0.3], transition: { duration: 1.1, ease: "easeOut" } }} />))}

            <motion.span
              className="absolute flex items-center justify-center rounded-full"
              style={{ left: -66, top: -66, width: 132, height: 132, background: "radial-gradient(circle at 35% 28%, #e0394a 0%, #b3162b 52%, #6d0a18 100%)", boxShadow: "0 8px 20px rgba(60,10,10,0.55), inset 0 0 0 4px rgba(255,160,160,0.25), inset 0 -6px 10px rgba(60,0,10,0.5)", clipPath: "polygon(50% 0%, 61% 4%, 73% 2%, 82% 10%, 94% 15%, 97% 28%, 100% 40%, 97% 53%, 100% 66%, 92% 76%, 90% 89%, 78% 93%, 67% 100%, 55% 96%, 43% 100%, 31% 94%, 19% 95%, 11% 85%, 3% 76%, 5% 62%, 0% 50%, 4% 38%, 2% 25%, 11% 16%, 18% 6%, 32% 5%, 40% 0%)" }}
              animate={{ scale: [1, 1.07, 1] }}
              exit={{ scale: [1, 1.25, 0.2], opacity: [1, 1, 0], rotate: [0, -8, 20], transition: { duration: 0.35 } }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="absolute rounded-full" style={{ inset: 14, border: "2px solid rgba(255,214,200,0.55)" }} />
              <span style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 700, fontSize: "1.2rem", letterSpacing: "0.22em", paddingLeft: "0.22em", color: "#ffe3b5", textShadow: "0 2px 3px rgba(60,0,10,0.7)" }}>OPEN</span>
              <span className="gate-glint" />
            </motion.span>
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
