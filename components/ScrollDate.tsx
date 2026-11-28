"use client";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const W = 66;        // scroll width (cqw)
const ROLLED = 3.2;  // paper height when rolled up (cqw)
const ROD = 5.6;     // rod thickness (cqw)

function Rod({ glow = false }: { glow?: boolean }) {
  return (
    <div className="relative" style={{ height: `calc(${ROD} * var(--u))`, width: `calc(${W + 6} * var(--u))`, marginLeft: "calc(-3 * var(--u))" }}>
      <div className="absolute inset-y-0 rounded-full" style={{ left: "calc(2.4 * var(--u))", right: "calc(2.4 * var(--u))", background: "linear-gradient(180deg,#a9733a 0%,#7a4a1f 45%,#4d2c10 100%)", boxShadow: `0 calc(0.8 * var(--u)) calc(1.8 * var(--u)) rgba(60,30,10,0.45)${glow ? ", 0 0 calc(3.2 * var(--u)) rgba(255,214,120,0.95)" : ""}`, transition: "box-shadow 0.4s" }}>
        <div className="absolute inset-x-[4%] top-[14%] h-[26%] rounded-full" style={{ background: "linear-gradient(90deg,transparent,rgba(255,235,190,0.55),transparent)" }} />
        <div className="absolute inset-x-0 top-1/2 h-[1px]" style={{ background: "rgba(40,20,5,0.35)" }} />
      </div>
      {[0, 1].map((side) => (
        <div key={side} className="absolute top-1/2 -translate-y-1/2 rounded-full" style={{ [side ? "right" : "left"]: 0, width: `calc(${ROD * 1.25} * var(--u))`, height: `calc(${ROD * 1.25} * var(--u))`, background: "radial-gradient(circle at 35% 30%, #fff3c4 0%, #f2c75c 45%, #8a5a12 100%)", boxShadow: "0 calc(0.6 * var(--u)) calc(1.2 * var(--u)) rgba(60,30,10,0.45)", marginTop: 0 }} />
      ))}
    </div>
  );
}

const BLOOM_C = ["#ff9f1c", "#f7a8b8", "#ffffff", "#ffbf47", "#ff8fa3"];

// A hanging scroll: pull the bottom rod down to unroll it and read the date.
type Content = { hindi: string; big: string; month: string; label: string; note?: string };
const WEDDING: Content = { hindi: "शुभ विवाह", big: "16", month: "FEBRUARY 2027", label: "THE WEDDING" };

export default function ScrollDate({ enabled, content = WEDDING, unit = 1, hint = "Pull the scroll to see the date", suspense = false, light = false }: { enabled: boolean; content?: Content; unit?: number; hint?: string; suspense?: boolean; light?: boolean }) {
  const OPEN = content.note ? 52 : 46;        // paper height when fully unrolled (cqw)
  const h = useMotionValue(ROLLED);           // current paper height in cqw
  const rootRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ y0: number; h0: number; unit: number } | null>(null);
  const [touched, setTouched] = useState(false);
  const [done, setDone] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [stage, setStage] = useState<0 | 1 | 2>(0);   // suspense mode: 1 = the box is spinning, 2 = date revealed
  const spin = useMotionValue(0);

  const paperH = useTransform(h, (v) => `calc(${v} * var(--u))`);
  const textOpacity = useTransform(h, suspense ? [ROLLED, ROLLED + 14, OPEN] : [ROLLED, ROLLED + 10, OPEN], [0, 0.7, 1]);
  const tasselY = useTransform(h, (v) => `calc(${v - ROLLED} * var(--u))`);

  const finish = () => {
    if (done) return;
    setDone(true);
    if (suspense) setStage(1);
    animate(h, OPEN, { type: "spring", stiffness: 90, damping: 14 });
  };

  // the box turns and turns for three seconds, then settles on the date
  const spinStarted = useRef(false);
  useEffect(() => {
    if (stage !== 1 || spinStarted.current) return;
    spinStarted.current = true;
    setTimeout(() => rootRef.current?.scrollIntoView({ block: "center", behavior: "smooth" }), 400);
    animate(spin, 360 * 6, { duration: 3.6, delay: 0.5, ease: [0.25, 0.55, 0.2, 1] });
    setTimeout(() => setStage(2), 0.5 * 1000 + 3000);   // swap the face to the date as it slows
  }, [stage, spin]);

  const onDown = (e: React.PointerEvent) => {
    if (!enabled || done) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    const pxPer = (rootRef.current?.clientWidth ?? 300) / W;     // px per cqw
    drag.current = { y0: e.clientY, h0: h.get(), unit: pxPer };
    setTouched(true); setDragging(true);
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const next = Math.min(OPEN + 2, Math.max(ROLLED, d.h0 + (e.clientY - d.y0) / d.unit));
    h.set(next);
    if (next >= OPEN * 0.82) { drag.current = null; setDragging(false); finish(); }
  };
  const onUp = () => {
    const d = drag.current;
    drag.current = null; setDragging(false);
    if (!d || done) return;
    if (h.get() > OPEN * 0.5) finish();
    else animate(h, ROLLED, { type: "spring", stiffness: 160, damping: 13 });   // springs back up
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (enabled && !done && (e.key === "Enter" || e.key === " " || e.key === "ArrowDown")) finish(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, done]);

  return (
    <motion.div ref={rootRef} className="relative mx-auto" style={{ ["--u" as string]: `${unit}cqw`, width: `calc(${W} * var(--u))`, perspective: "calc(150 * var(--u))" }} initial={{ opacity: 0, y: "calc(-4 * var(--u))" }} animate={enabled ? { opacity: 1, y: 0 } : { opacity: 0, y: "calc(-4 * var(--u))" }} transition={{ duration: 1.1, ease: "easeOut" }}>
      <motion.div style={{ rotateY: spin, transformStyle: "preserve-3d" }}>
      {/* the two hanging cords */}
      {[10, 90].map((p) => (<div key={p} className="absolute" style={{ left: `${p}%`, top: "calc(-5 * var(--u))", width: "calc(0.5 * var(--u))", height: "calc(5.4 * var(--u))", background: "linear-gradient(#f2c75c,#a8731a)" }} />))}
      <Rod />
      {/* the paper */}
      <motion.div className="relative mx-auto overflow-hidden" style={{ width: `calc(${W - 5} * var(--u))`, height: paperH, background: "linear-gradient(90deg,#d9bf8a 0%,#f7ecc9 8%,#fff8e3 50%,#f7ecc9 92%,#d9bf8a 100%)", boxShadow: "inset 0 calc(-1.4 * var(--u)) calc(2 * var(--u)) rgba(160,110,40,0.18)" }}>
        <motion.div className="absolute inset-x-0 top-0 flex flex-col items-center justify-center text-center" style={{ height: `calc(${OPEN} * var(--u))`, opacity: textOpacity }}>
          {suspense && stage < 2 ? (
            <div className="relative flex h-full w-full flex-col items-center justify-center">
              <div className="absolute" style={{ inset: "calc(2.2 * var(--u))", border: "calc(0.35 * var(--u)) solid rgba(184,134,43,0.65)", outline: "calc(0.2 * var(--u)) solid rgba(184,134,43,0.4)", outlineOffset: "calc(0.8 * var(--u))" }} />
              <motion.div className="relative font-script" style={{ fontSize: "calc(26 * var(--u))", lineHeight: 1, color: "#8a5a1a" }} animate={{ scale: [1, 1.12, 1], opacity: [0.6, 1, 0.6] }} transition={{ duration: 0.9, repeat: Infinity }}>?</motion.div>
              <div className="relative italic" style={{ fontSize: "calc(3.6 * var(--u))", color: "#6b4a2a", fontFamily: "var(--font-cormorant), serif", letterSpacing: "0.1em", marginTop: "calc(1.4 * var(--u))" }}>unveiling the date…</div>
            </div>
          ) : (<>
          <div className="absolute" style={{ inset: "calc(2.2 * var(--u))", border: "calc(0.35 * var(--u)) solid rgba(184,134,43,0.65)", outline: "calc(0.2 * var(--u)) solid rgba(184,134,43,0.4)", outlineOffset: "calc(0.8 * var(--u))" }} />
          {content.hindi && <div className="relative font-deva" style={{ fontSize: "calc(4 * var(--u))", color: "#9a6b1e" }}>{content.hindi}</div>}
          <div className="relative font-script" style={{ fontSize: content.note ? "calc(15 * var(--u))" : "calc(20 * var(--u))", lineHeight: 0.95, color: "#8a5a1a", textShadow: "0 calc(0.3 * var(--u)) 0 rgba(184,134,43,0.3)" }}>{content.big}</div>
          <div className="relative" style={{ fontSize: "calc(4.4 * var(--u))", letterSpacing: "0.36em", color: "#6b4a2a", fontFamily: "var(--font-cormorant), serif", fontWeight: 700, marginTop: "calc(0.6 * var(--u))" }}>{content.month}</div>
          <div className="relative flex items-center" style={{ gap: "calc(1.6 * var(--u))", margin: "calc(1.4 * var(--u)) 0 calc(1.2 * var(--u))" }}><span style={{ width: "calc(10 * var(--u))", height: "calc(0.3 * var(--u))", background: "linear-gradient(90deg,transparent,#b8862b)" }} /><span style={{ color: "#c2570c", fontSize: "calc(3.2 * var(--u))" }}>✿</span><span style={{ width: "calc(10 * var(--u))", height: "calc(0.3 * var(--u))", background: "linear-gradient(270deg,transparent,#b8862b)" }} /></div>
          <div className="relative" style={{ fontSize: "calc(3.8 * var(--u))", color: "#6b4a2a", fontFamily: "var(--font-cormorant), serif", fontWeight: 600, letterSpacing: "0.2em" }}>{content.label}</div>
          {content.note && <div className="relative" style={{ fontSize: "calc(2.9 * var(--u))", color: "#4a3216", fontFamily: "var(--font-cormorant), serif", fontStyle: "italic", marginTop: "calc(1.2 * var(--u))", padding: "0 calc(8 * var(--u))", lineHeight: 1.3 }}>{content.note}</div>}
          </>)}
        </motion.div>
      </motion.div>
      {/* bottom rod: the handle — drag it down */}
      <motion.div className="relative" style={{ marginTop: 0 }}>
        <div onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} style={{ touchAction: "none", cursor: done ? "default" : dragging ? "grabbing" : "grab", paddingBlock: "calc(3 * var(--u))", marginBlock: "calc(-3 * var(--u))", position: "relative", zIndex: 2, pointerEvents: enabled && !done ? "auto" : "none" }}>
          <Rod glow={enabled && !done} />
          {/* tassel */}
          <div className="absolute left-1/2 -translate-x-1/2" style={{ top: `calc(${ROD + 2.4} * var(--u))` }}>
            <div className="mx-auto" style={{ width: "calc(0.5 * var(--u))", height: "calc(3 * var(--u))", background: "linear-gradient(#f2c75c,#a8731a)" }} />
            <div className="mx-auto rounded-full" style={{ width: "calc(3.4 * var(--u))", height: "calc(3.4 * var(--u))", background: "radial-gradient(circle at 35% 30%,#fff3c4,#f2c75c 50%,#8a5a12)" }} />
            <div className="mx-auto" style={{ width: "calc(3 * var(--u))", height: "calc(4.4 * var(--u))", background: "repeating-linear-gradient(90deg,#f2c75c 0 calc(0.3 * var(--u)),transparent calc(0.3 * var(--u)) calc(0.7 * var(--u)))", clipPath: "polygon(15% 0,85% 0,100% 100%,0 100%)" }} />
          </div>
        </div>
      </motion.div>

      </motion.div>

      {/* hint — lives under the tassel, in the flow, so it never collides with the next tile */}
      <div style={{ height: "calc(17 * var(--u))" }} className="relative">
        <AnimatePresence>
          {enabled && !touched && !done && (
            <motion.div key="hint" className="pointer-events-none absolute inset-x-0 flex flex-col items-center" style={{ top: "calc(10.5 * var(--u))" }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: 0.6 }}>
              <motion.span style={{ fontSize: "calc(5 * var(--u))", lineHeight: 1, color: light ? "#f6e3b8" : "#8a5a1a" }} animate={{ y: ["calc(-0.6 * var(--u))", "calc(1.4 * var(--u))", "calc(-0.6 * var(--u))"] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>↓</motion.span>
              <span className="italic" style={{ fontSize: "calc(3.8 * var(--u))", color: light ? "#f6e3b8" : "#6b4a2a", fontFamily: "var(--font-cormorant), serif", letterSpacing: "0.06em", textShadow: light ? "0 1px 6px rgba(30,8,0,0.9)" : "0 0 6px #fff8e6, 0 0 6px #fff8e6" }}>{hint}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* petals when it opens */}
      {(suspense ? stage === 2 : done) && Array.from({ length: 24 }, (_, i) => {
        const a = (i / 24) * Math.PI * 2, d = 30 + (i % 4) * 10;
        return (<motion.span key={i} className="pointer-events-none absolute left-1/2 rounded-full" style={{ top: `calc(${ROD + 14} * var(--u))`, width: "calc(2.6 * var(--u))", height: "calc(2.6 * var(--u))", background: BLOOM_C[i % 5], boxShadow: "inset 0 0 0 calc(0.4 * var(--u)) rgba(255,255,255,0.5)" }} initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }} animate={{ x: `calc(${Math.cos(a) * d} * var(--u))`, y: `calc(${Math.sin(a) * d * 0.5} * var(--u))`, opacity: 0, scale: 1.3 }} transition={{ duration: 1.8, ease: "easeOut" }} />);
      })}
    </motion.div>
  );
}
