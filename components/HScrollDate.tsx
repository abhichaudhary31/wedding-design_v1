"use client";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useRef, useState } from "react";

const ROD = 5;        // rod thickness (u)
const H = 25;         // scroll height (u)
const ROLLED = 2.5;   // paper width when rolled (u)
const OPEN = 60;      // paper width when open (u)
const BLOOM = ["#ff9f1c", "#f7a8b8", "#ffffff", "#ffbf47", "#ff8fa3"];

function VRod({ glow = false }: { glow?: boolean }) {
  return (
    <div className="relative" style={{ width: `calc(${ROD} * var(--u))`, height: `calc(${H + 5} * var(--u))`, marginTop: "calc(-2.5 * var(--u))" }}>
      <div className="absolute inset-x-0 rounded-full" style={{ top: "calc(2.4 * var(--u))", bottom: "calc(2.4 * var(--u))", background: "linear-gradient(90deg,#a9733a 0%,#7a4a1f 45%,#4d2c10 100%)", boxShadow: `calc(0.8 * var(--u)) 0 calc(1.8 * var(--u)) rgba(30,10,0,0.5)${glow ? ", 0 0 calc(3 * var(--u)) rgba(255,214,120,0.95)" : ""}`, transition: "box-shadow 0.4s" }}>
        <div className="absolute inset-y-[4%] left-[14%] w-[26%] rounded-full" style={{ background: "linear-gradient(180deg,transparent,rgba(255,235,190,0.55),transparent)" }} />
      </div>
      {[0, 1].map((e) => (<div key={e} className="absolute left-1/2 -translate-x-1/2 rounded-full" style={{ [e ? "bottom" : "top"]: 0, width: `calc(${ROD * 1.25} * var(--u))`, height: `calc(${ROD * 1.25} * var(--u))`, background: "radial-gradient(circle at 35% 30%, #fff3c4 0%, #f2c75c 45%, #8a5a12 100%)", boxShadow: "0 calc(0.6 * var(--u)) calc(1.2 * var(--u)) rgba(30,10,0,0.5)" }} />))}
    </div>
  );
}

// A horizontal scroll: the right-hand rod is the handle — drag it to the right and the paper unrolls sideways,
// uncovering the date. Compact in height, so it takes little room on the page.
export default function HScrollDate({ enabled, unit = 1.02, light = false, hint = "Pull to unroll the date" }: { enabled: boolean; unit?: number; light?: boolean; hint?: string }) {
  const w = useMotionValue(ROLLED);
  const rootRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x0: number; w0: number; pxPer: number } | null>(null);
  const [touched, setTouched] = useState(false);
  const [done, setDone] = useState(false);
  const [dragging, setDragging] = useState(false);

  const paperW = useTransform(w, (v) => `calc(${v} * var(--u))`);
  const textOpacity = useTransform(w, [ROLLED + 4, OPEN * 0.8], [0, 1]);

  const finish = () => { if (done) return; setDone(true); animate(w, OPEN, { type: "spring", stiffness: 90, damping: 15 }); };

  const onDown = (e: React.PointerEvent) => {
    if (!enabled || done) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    const total = (OPEN + 2 * ROD) * 1;
    const pxPer = (rootRef.current?.getBoundingClientRect().width ?? 300) / total;
    drag.current = { x0: e.clientX, w0: w.get(), pxPer };
    setTouched(true); setDragging(true);
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const next = Math.min(OPEN + 2, Math.max(ROLLED, d.w0 + (e.clientX - d.x0) / d.pxPer));
    w.set(next);
    if (next >= OPEN * 0.8) { drag.current = null; setDragging(false); finish(); }
  };
  const onUp = () => {
    const d = drag.current; drag.current = null; setDragging(false);
    if (!d || done) return;
    if (w.get() > OPEN * 0.45) finish(); else animate(w, ROLLED, { type: "spring", stiffness: 170, damping: 14 });
  };

  const ink = light ? "#f6e3b8" : "#6b4a2a";
  return (
    <div ref={rootRef} className="relative mx-auto" style={{ ["--u" as string]: `${unit}cqw`, width: `calc(${OPEN + 2 * ROD} * var(--u))`, maxWidth: "100%" }}>
      <div className="flex items-start justify-start" style={{ height: `calc(${H} * var(--u))` }}>
        <VRod />
        <motion.div className="relative overflow-hidden" style={{ width: paperW, height: `calc(${H} * var(--u))`, background: "linear-gradient(180deg,#d9bf8a 0%,#f7ecc9 9%,#fff8e3 50%,#f7ecc9 91%,#d9bf8a 100%)", boxShadow: "inset calc(1.4 * var(--u)) 0 calc(2 * var(--u)) rgba(160,110,40,0.2)" }}>
          <motion.div className="absolute left-0 top-0 flex items-center justify-center" style={{ width: `calc(${OPEN} * var(--u))`, height: "100%", opacity: textOpacity }}>
            <div className="absolute" style={{ inset: "calc(1.6 * var(--u))", border: "calc(0.3 * var(--u)) solid rgba(184,134,43,0.65)", outline: "calc(0.18 * var(--u)) solid rgba(184,134,43,0.4)", outlineOffset: "calc(0.6 * var(--u))" }} />
            <div className="relative flex items-center" style={{ gap: "calc(4 * var(--u))" }}>
              <div className="font-script" style={{ fontSize: "calc(17 * var(--u))", lineHeight: 0.9, color: "#8a5a1a", textShadow: "0 calc(0.3 * var(--u)) 0 rgba(184,134,43,0.3)" }}>16</div>
              <div className="text-left" style={{ fontFamily: "var(--font-cormorant), serif", color: "#6b4a2a" }}>
                <div className="font-deva" style={{ fontSize: "calc(3.6 * var(--u))", color: "#9a6b1e" }}>शुभ विवाह</div>
                <div style={{ fontSize: "calc(4 * var(--u))", letterSpacing: "0.24em", fontWeight: 700, marginTop: "calc(0.2 * var(--u))" }}>FEBRUARY</div>
                <div style={{ fontSize: "calc(4 * var(--u))", letterSpacing: "0.24em", fontWeight: 700 }}>2027</div>
                <div style={{ fontSize: "calc(2.9 * var(--u))", letterSpacing: "0.18em", fontWeight: 600, marginTop: "calc(0.5 * var(--u))" }}>THE WEDDING</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
        {/* the handle rod, dragged to the right */}
        <div onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} style={{ touchAction: "none", cursor: done ? "default" : dragging ? "grabbing" : "grab", paddingInline: "calc(2.5 * var(--u))", marginInline: "calc(-2.5 * var(--u))", position: "relative", zIndex: 2, pointerEvents: enabled && !done ? "auto" : "none" }}>
          <VRod glow={enabled && !done} />
        </div>
        <AnimatePresence>
          {enabled && !touched && !done && (
            <motion.div key="hint" className="pointer-events-none flex flex-col justify-center" style={{ height: "100%", marginLeft: "calc(3 * var(--u))", color: ink, textShadow: light ? "0 1px 6px rgba(30,8,0,0.9)" : "0 0 6px #fff8e6" }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: 0.6 }}>
              <motion.span style={{ fontSize: "calc(6 * var(--u))", lineHeight: 1 }} animate={{ x: ["calc(-0.6 * var(--u))", "calc(2 * var(--u))", "calc(-0.6 * var(--u))"] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}>→</motion.span>
              <span className="italic" style={{ fontSize: "calc(3.4 * var(--u))", fontFamily: "var(--font-cormorant), serif", letterSpacing: "0.04em", maxWidth: "calc(22 * var(--u))", lineHeight: 1.2 }}>{hint}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {done && Array.from({ length: 22 }, (_, i) => {
        const a = (i / 22) * Math.PI * 2, d = 24 + (i % 4) * 8;
        return (<motion.span key={i} className="pointer-events-none absolute rounded-full" style={{ left: "50%", top: "50%", width: "calc(2.2 * var(--u))", height: "calc(2.2 * var(--u))", background: BLOOM[i % 5] }} initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }} animate={{ x: `calc(${Math.cos(a) * d} * var(--u))`, y: `calc(${Math.sin(a) * d * 0.45} * var(--u))`, opacity: 0, scale: 1.3 }} transition={{ duration: 1.7, ease: "easeOut" }} />);
      })}
    </div>
  );
}
