"use client";
import { AnimatePresence, animate, motion, useMotionValue, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import FlowerBanner from "./FlowerBanner";
import FlowerBunches from "./FlowerBunches";
import FlowerSpinner from "./FlowerSpinner";
import FrameBorder from "./FrameBorder";
import HScrollDate from "./HScrollDate";
import FlowerShower from "./FlowerShower";
import { HOUSE } from "./NightHouse";
import { Bubble } from "./People";

// Stage 1: the "Shaadi ka Ghar" loading frame (first design image), then a camera move into the house.
// Artwork coordinates are percentages of the 804x1634 design crop.

// The camera flies toward the door of the house. DOOR_L is that door in the loading painting;
// DOOR_SHIFT slides it onto the door of the front-view artwork; at ZOOM x the two houses are the same size.
// The decorated house stands in the loading painting (box HL, % of the stage). The camera zooms by exactly the amount that
// makes it the same size and place as the house in the front-view scene (HOUSE) — one house, one continuous move.
const HL = { l: 22, w: 56 };
const HLH = (HL.w * 804 * 643) / 875 / 1634;
const HL_T = 56.9 - HLH;
const DOOR_LX = HL.l + HL.w * 0.495, DOOR_LY = HL_T + HLH * 0.45;
const DOOR_FX = HOUSE.l + HOUSE.w * 0.495, DOOR_FY = HOUSE.t + ((HOUSE.w * 804 * 643) / 875 / 1634) * 0.45;
const DOOR_L = { x: `${DOOR_LX.toFixed(2)}%`, y: `${DOOR_LY.toFixed(2)}%` };
const ZOOM = HOUSE.w / HL.w;
const DOOR_SHIFT = { x: `${(DOOR_FX - DOOR_LX).toFixed(2)}%`, y: `${(DOOR_FY - DOOR_LY).toFixed(2)}%` };
const PLATE_T = { x: `${(-(DOOR_FX - DOOR_LX) / ZOOM).toFixed(3)}%`, y: `${(-(DOOR_FY - DOOR_LY) / ZOOM).toFixed(3)}%` };
const FLY = 4.8;                                  // seconds
const FLY_EASE = [0.45, 0, 0.25, 1] as const;     // slow start, glide, soft arrival
const PLATE_AT = 2.5;                             // front-view house starts to resolve (seconds into the fly)

// ---- the door scene (percentages of the front-view artwork) ----
// the door of the decorated house, and where the groom and bride stand (all % of the 804 x 1634 stage)
const DOOR = { l: 44.6, t: 46.4, w: 13.4, h: 8, seam: 51.3 };
const GROOM = { l: 45.5, t: 48.3, w: 5.69, h: 7.8 };
const BRIDE = { l: 50.7, t: 49.5, w: 8.99, h: 6.6 };

type Line = { who: "groom" | "bride"; text: string; ms: number };
const TALK: Line[] = [
  { who: "bride", text: "ओ हो! यो द्वार खोल दे हो! 😊", ms: 3000 },          // Kumaoni
  { who: "groom", text: "के बोली? म्हारे तो कुछ पल्ले ना पड़ा! 😵", ms: 3000 },  // he doesn't understand
  { who: "bride", text: "अरे बाबा! कह रही हूँ — दरवाज़ा खोलो! 🙄", ms: 3400 }, // she explains in Hindi
  { who: "groom", text: "ओ अच्छा! अब समझा! 💡", ms: 2400 },
  { who: "bride", text: "चलो, साथ में खोलते हैं! 🚪", ms: 2400 },
];
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

type Petal = { l: number; s: number; d: number; t: number; x: number; c: string };

export default function Intro({ onReady, storyP }: { onReady?: () => void; storyP: MotionValue<number> }) {
  const { scrollY } = useScroll();
  const showerOpacity = useTransform(scrollY, [0, 520], [1, 0]);
  const cueOpacity = useTransform(scrollY, [0, 160], [1, 0]);   // the chevron melts away as soon as they start scrolling
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 12));
  const [pct, setPct] = useState(0);
  const [petals, setPetals] = useState<Petal[]>([]);
  const [fly, setFly] = useState(false);
  const [arrived, setArrived] = useState(false);  // camera has reached the house
  const [climb, setClimb] = useState(false);       // they walk up the staircase to the door
  const [camera, setCamera] = useState(false);
  const [camY, setCamY] = useState(0);
  const [still, setStill] = useState(false);   // the camera has stopped: switch from a zoom transform to a genuinely enlarged layout, so nothing is magnified from a small raster     // the camera closes in on the door
  const night = false;
  const [walk, setWalk] = useState(false);          // couple gliding in from both edges
  const [bloom, setBloom] = useState(false);     // the corner flowers come back once the couple have arrived
  const [met, setMet] = useState(false);           // they have reached the door
  const [say, setSay] = useState<Line | null>(null);
  const [spark, setSpark] = useState(false);
  const [doorOpen, setDoorOpen] = useState(false);
  const [portal, setPortal] = useState(false);     // the next frame comes out of the door
  const [namesOn, setNamesOn] = useState(false);
  const [dateReady, setDateReady] = useState(false);
  const nudge = dateReady && !scrolled;
  // the little hop that tells the visitor there is more beneath. ONE shared value drives the artwork, the names and the date,
  // so they move in perfect lockstep. It stops (and settles back to rest) the moment they scroll.
  const hopY = useMotionValue(0);
  useEffect(() => {
    if (!nudge) { animate(hopY, 0, { duration: 0.3 }); return; }
    const c = animate(hopY, [0, -26, 0, -13, 0], { duration: 1.5, ease: "easeOut", times: [0, 0.3, 0.6, 0.8, 1], repeat: Infinity, repeatDelay: 2.4, delay: 1.2 });
    return () => c.stop();
  }, [nudge, hopY]);
  const started = useRef(false);
  const resolve = useMotionValue(0); // 0 → 1: the front-view artwork comes into focus and grows to fill the frame

  // hold the page on the opening until the names frame is ready; then the page can be scrolled
  useEffect(() => {
    if (dateReady) return;
    document.body.style.overflow = "hidden";
    window.scrollTo(0, 0);
    return () => { document.body.style.overflow = ""; };
  }, [dateReady]);
  useEffect(() => { if (dateReady) onReady?.(); }, [dateReady, onReady]);

  useEffect(() => {
    const cols = ["#f7a8b8", "#ff8fa3", "#ffd6e0", "#f4b6c2", "#ffffff"];
    setPetals(Array.from({ length: 16 }, () => ({ l: Math.random() * 100, s: 8 + Math.random() * 11, d: 9 + Math.random() * 8, t: Math.random() * 9, x: (Math.random() - 0.3) * 90, c: cols[Math.floor(Math.random() * cols.length)] })));
  }, []);

  // progress fills over ~4.6s
  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 4600);
      setPct(Math.round((p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // at 100% the camera starts flying toward the house
  useEffect(() => {
    if (pct < 100 || started.current) return;
    started.current = true;
    const t1 = setTimeout(() => setFly(true), 600);
    const t2 = setTimeout(() => { animate(resolve, 1, { duration: FLY - PLATE_AT - 0.2, ease: "easeInOut" }); }, 600 + PLATE_AT * 1000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [pct, resolve]);

  // once the camera has arrived: the couple walk in from both sides, chat, and open the door together
  useEffect(() => {
    if (!fly) return;
    let dead = false;
    (async () => {
      await wait(600 + FLY * 1000 + 100);
      if (dead) return;
      setArrived(true);
      await wait(400);
      if (dead) return;
      { const st = document.querySelector(".intro-stage") as HTMLElement | null; const rt = document.querySelector(".intro-root") as HTMLElement | null; if (st && rt) setCamY(rt.clientHeight / 2 - (DOOR.seam > 0 ? 0.504 : 0.5) * st.clientHeight); }   // bring the door to the middle of the screen, whatever its shape
      setCamera(true);                                  // the camera closes in on the door
      await wait(3750);
      setStill(true);                                   // …and, once it has stopped, draw everything at its real size
      await wait(150);
      if (dead) return;
      setWalk(true);                                    // groom from the left, bride from the right
      await wait(3100);
      setMet(true);
      setBloom(true);
      await wait(900);
      if (dead) return;
      await wait(1200);                                 // the two of them stand at the door
      if (dead) return;
      setSpark(true);                                   // hands on the handles
      await wait(900);
      setDoorOpen(true);                                // they open the door together — light pours out at once
      await wait(450);
      setPortal(true);                                  // …and the save-the-date page is simply there, flowers showering
      await wait(1500);
      setNamesOn(true);                                 // the names are written in
      await wait(4200);
      setDateReady(true);                               // …and the date is left for the visitor to uncover
    })();
    return () => { dead = true; };
  }, [fly]);

  // feathered edge of the front-view artwork grows until it covers the whole frame
  const maskSize = useTransform(resolve, (v) => `${68 + 172 * v}% ${68 + 172 * v}%`);
  const plateOpacity = useTransform(resolve, [0, 0.4], [0, 1]);
  const plateBlur = useTransform(resolve, () => "none");
  const feather = "radial-gradient(ellipse closest-side at 50% 50%, #000 62%, transparent 100%)";

  return (
    <div className={`intro-root select-none overflow-hidden ${dateReady ? "absolute left-0 top-0 w-full" : "fixed-shell"} z-50`} style={{ backgroundColor: dateReady ? "transparent" : night ? "#0b1544" : "#efe7d6", pointerEvents: dateReady ? "none" : "auto", transition: "background-color 2.6s", ...(dateReady ? { height: "114svh" } : {}) }}>
      <div className={`intro-stage ${dateReady ? "intro-ready" : ""}`}>
        {/* the camera: it closes in on the door once the house has come into view */}
        <motion.div className="absolute" style={still ? { left: `${DOOR.seam * (1 - 4.3)}%`, top: `calc(${50.4 * (1 - 4.3)}% + ${camY}px)`, width: "430%", height: "430%" } : { inset: 0, transformOrigin: `${DOOR.seam}% 50.4%` }} animate={still ? { scale: 1, y: 0 } : { scale: camera ? 4.3 : 1, y: camera ? camY : 0 }} transition={still ? { duration: 0 } : { duration: 3.6, ease: [0.45, 0, 0.25, 1] }}>
          {/* ===== the world: village → house. One camera move; every layer travels at its own speed ===== */}
          <motion.div
            className="absolute inset-0"
            style={{ transformOrigin: `${DOOR_L.x} ${DOOR_L.y}` }}
            animate={{ scale: fly ? ZOOM : 1, x: fly ? DOOR_SHIFT.x : "0%", y: fly ? DOOR_SHIFT.y : "0%" }}
            transition={{ duration: FLY, ease: FLY_EASE }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <motion.img src="/intro/loading-base.webp" alt="" draggable={false} className="absolute inset-0 h-full w-full" animate={{ filter: "blur(0px)" }} transition={{ duration: FLY, ease: "easeIn" }} />

            {/* the decorated house, in the loading painting */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/intro/house.webp" alt="" draggable={false} className="absolute h-auto" style={{ left: `${HL.l}%`, top: `${HL_T}%`, width: `${HL.w}%`, filter: "drop-shadow(0 0.6cqw 0.8cqw rgba(60,40,20,0.25))" }} />
          <div className="mist absolute left-0 top-[36%] h-[7%] w-[80%] rounded-full bg-white/35 blur-2xl" style={{ animationDuration: "70s", animationDelay: "-15s" }} />
            <div className="mist absolute left-0 top-[46%] h-[6%] w-[70%] rounded-full bg-white/30 blur-2xl" style={{ animationDuration: "95s", animationDelay: "-60s" }} />
            {[0, 1, 2].map((i) => (
              <motion.svg key={i} viewBox="0 0 32 12" className="absolute h-[1.1%] w-[4%] text-[#5b4a3a]/70" style={{ top: `${9 + i * 3.4}%`, left: "-6%" }} animate={{ x: ["0cqw", "118cqw"], y: [0, -8, 4, 0] }} transition={{ duration: 26 + i * 6, delay: i * 4, repeat: Infinity, ease: "linear" }}>
                <path d="M0 8 Q8 -2 16 8 Q24 -2 32 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </motion.svg>
            ))}

            {/* the same house from the front: it lives in the world too, so it rides the very same camera move
                (drawn at 1/ZOOM size so that it lands exactly full-frame when the camera arrives) */}
            <motion.div
              className="absolute inset-0"
              style={{ transformOrigin: `${DOOR_L.x} ${DOOR_L.y}`, x: PLATE_T.x, y: PLATE_T.y, scale: 1 / ZOOM, opacity: plateOpacity, filter: plateBlur, maskImage: feather, WebkitMaskImage: feather, maskSize, WebkitMaskSize: maskSize, maskPosition: "center", WebkitMaskPosition: "center", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat" }}
            >
              {/* drawn at 4.3x size and scaled back, so the browser keeps full resolution once the camera has zoomed in */}
              <div className="absolute left-0 top-0" style={still ? { width: "100%", height: "100%" } : { width: "430%", height: "430%", transform: "scale(0.23256)", transformOrigin: "0 0" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/intro/house.webp" alt="" draggable={false} className="absolute h-auto" style={{ left: `${HOUSE.l}%`, top: `${HOUSE.t}%`, width: `${HOUSE.w}%` }} />
              </div>
            </motion.div>
          </motion.div>

          {/* ===== foreground flowers: closest to the camera, so they rush past and out of frame ===== */}
          <motion.div
            className="absolute inset-0"
            style={{ transformOrigin: "50% 58%" }}
            animate={{ scale: fly ? 4.4 : 1, opacity: fly ? 0 : 1, filter: fly ? "blur(3px)" : "blur(0px)" }}
            transition={{ scale: { duration: FLY * 0.8, ease: [0.55, 0, 0.55, 1] }, opacity: { duration: 0.9, delay: FLY * 0.8 - 0.9 }, filter: { duration: FLY * 0.8 } }}
          >
            <FlowerBunches />
          </motion.div>

          {/* petals drifting down (not part of the world, so they never get blown up) */}
          <motion.div className="pointer-events-none absolute inset-0 overflow-hidden" animate={{ opacity: fly ? 0 : 1 }} transition={{ duration: 1.2 }}>
            {petals.map((p, i) => (
              <motion.span key={i} className="absolute block rounded-[60%_40%_60%_40%]" style={{ left: `${p.l}%`, top: "-3%", width: `${p.s * 0.12}cqw`, height: `${p.s * 0.09}cqw`, background: p.c, opacity: 0.85 }} animate={{ y: ["0cqh", "110cqh"], x: [0, p.x], rotate: [0, 520] }} transition={{ duration: p.d, delay: p.t, repeat: Infinity, ease: "linear" }} />
            ))}
          </motion.div>


          {/* ===== the door: warm light pours out as they open it ===== */}
          <motion.div className="pointer-events-none absolute" style={{ left: `${DOOR.l}%`, top: `${DOOR.t}%`, width: `${DOOR.w}%`, height: `${DOOR.h}%`, background: "radial-gradient(ellipse at 50% 55%, #fffbe8 0%, #ffe39a 40%, #ffb43a 100%)", boxShadow: "0 0 9cqw 3cqw rgba(255,214,120,0.9)", opacity: 0 }} animate={{ opacity: doorOpen ? 1 : 0 }} transition={{ duration: 0.12 }} />
          {/* a sparkle where their hands meet the handles */}
          <motion.span className="pointer-events-none absolute block rounded-full" style={{ left: `${DOOR.seam}%`, top: "50.4%", width: "9cqw", height: "9cqw", marginLeft: "-4.5cqw", marginTop: "-4.5cqw", background: "radial-gradient(circle,#fff 0%,#ffe9a8 40%,transparent 70%)" }} initial={{ opacity: 0 }} animate={spark && !doorOpen ? { opacity: [0.2, 1, 0.4, 1], scale: [0.6, 1.3, 0.9, 1.4] } : { opacity: 0 }} transition={{ duration: 1.6, repeat: spark && !doorOpen ? Infinity : 0 }} />

        {/* ===== the groom and the bride: they stand on the first step below the door (drawn in house coordinates, so they stay
              on that step at any screen shape; the camera scale makes them the right size) ===== */}
        {([["groom", GROOM, "-22cqw", 0], ["bride", BRIDE, "22cqw", 0.2]] as const).map(([name, box, fromX, d]) => (
          <motion.div key={name} className="pointer-events-none absolute z-[5]" style={{ left: `${box.l}%`, top: `${box.t}%`, width: `${box.w}%`, height: `${box.h}%`, transformOrigin: "50% 100%" }}
            initial={{ x: fromX, opacity: 0 }}
            animate={walk ? { x: 0, opacity: doorOpen ? 0 : 1 } : { x: fromX, opacity: 0 }}
            transition={{ x: { duration: 3, ease: [0.25, 0.6, 0.3, 1], delay: d }, opacity: { duration: doorOpen ? 0.35 : 0.4, delay: doorOpen ? 0 : d } }}>
            <div style={still ? { width: "100%", height: "100%" } : { width: "430%", height: "430%", transform: "scale(0.23256)", transformOrigin: "0 0" }}>
              <motion.div className="h-full w-full origin-bottom" animate={walk && !met ? { y: ["0cqw", "-1.7cqw", "0cqw"], rotate: [0, name === "groom" ? 0.9 : -0.9, 0] } : { y: 0, rotate: 0 }} transition={walk && !met ? { duration: 0.55, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/intro/${name}.webp`} alt="" draggable={false} className="h-full w-full" style={{ filter: "drop-shadow(0 1.1cqw 1.3cqw rgba(60,30,10,0.35))" }} />
              </motion.div>
            </div>
          </motion.div>
        ))}
        </motion.div>

        {/* ===== the flowers return to the corners of the frame, swaying, once the couple have arrived ===== */}
        <motion.div className="pointer-events-none absolute inset-0 z-[8]" initial={{ opacity: 0 }} animate={{ opacity: bloom && !doorOpen ? 1 : 0 }} transition={{ duration: doorOpen ? 0.3 : 1.6, ease: "easeOut" }} aria-hidden>
          <FlowerBunches />
          {/* a few petals drifting through */}
          {petals.slice(0, 9).map((p, i) => (<motion.span key={i} className="absolute block rounded-[60%_40%_60%_40%]" style={{ left: `${p.l}%`, top: "-3%", width: `${p.s * 0.12}cqw`, height: `${p.s * 0.09}cqw`, background: p.c, opacity: 0.85 }} animate={{ y: ["0cqh", "110cqh"], x: [0, p.x], rotate: [0, 520] }} transition={{ duration: p.d, delay: p.t * 0.3, repeat: Infinity, ease: "linear" }} />))}
        </motion.div>

        {/* ===== the next frame comes out of the door, and grows to fill the screen ===== */}
        {/* the light that floods out of the door and carries us to the next page (transform + opacity only, so it stays smooth) */}
        <motion.div className="pointer-events-none absolute z-[9] rounded-full" style={{ left: `${DOOR.seam}%`, top: "50.5%", width: "230cqw", height: "230cqw", marginLeft: "-115cqw", marginTop: "-115cqw", background: "radial-gradient(circle, #ffffff 0%, #fff6d0 30%, #ffe39a 52%, rgba(255,214,120,0) 70%)", willChange: "transform, opacity" }}
          initial={{ scale: 0.06, opacity: 0 }}
          animate={!doorOpen ? { scale: 0.06, opacity: 0 } : portal ? { scale: 1, opacity: 0 } : { scale: 1, opacity: 1 }}
          transition={!doorOpen ? { duration: 0 } : portal ? { scale: { duration: 0.1 }, opacity: { duration: 0.7, ease: "easeIn" } } : { scale: { duration: 0.5, ease: [0.15, 0.8, 0.2, 1] }, opacity: { duration: 0.2 } }} />

      </div>

      {/* ===== the save-the-date page (outside the stage, so it always fits the real screen) ===== */}
        <motion.div className="intro-keep pointer-events-none absolute inset-0 z-[7] overflow-hidden" style={{ willChange: "opacity", transform: "translateZ(0)", backgroundColor: "#5a2410", ...(dateReady ? { WebkitMaskImage: "linear-gradient(180deg, #000 84%, transparent 100%)", maskImage: "linear-gradient(180deg, #000 84%, transparent 100%)" } : {}) }} initial={{ opacity: 0 }} animate={{ opacity: portal ? 1 : 0 }} transition={{ duration: 0.5, ease: "easeOut" }}>
          {/* the poster is always phone-shaped: full width on phones and tablets, a centred column on wide windows */}
          <div className="absolute left-1/2 top-0" style={{ width: "min(100cqw, calc(100svh * 0.757))", height: "114svh", transform: "translateX(-50%)", containerType: "size" }}>
          {/* the save-the-date page; it scrolls away with the page */}
                    <div className="absolute inset-0">
            <motion.div className="absolute inset-0" initial={{ scale: 1.1 }} animate={{ scale: portal ? 1 : 1.1 }} transition={{ duration: 3, ease: [0.2, 0.7, 0.2, 1] }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 20%, #7a3416 0%, #5f2410 55%, #4a1a0a 100%)" }} />
              <div className="absolute inset-0" style={{ opacity: 0.35, backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' seed='3'/><feColorMatrix values='0 0 0 0 0.3  0 0 0 0 0.1  0 0 0 0 0.02  0 0 0 0.9 -0.3'/></filter><rect width='200' height='200' filter='url(%23n)'/></svg>\")" }} />
              {/* the picture sits at the foot; its top dissolves into the leather above, so the extra lines of text have room */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {/* the artwork hops now and then, until they scroll, so they sense there is more beneath */}
              <motion.div className="absolute inset-0" style={{ y: hopY }}>
                <img src="/intro/poster.webp" alt="" draggable={false} className="absolute inset-x-0 bottom-0 w-full object-cover" style={{ top: "14svh", height: "100svh", objectPosition: "50% 100%", WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 26%)", maskImage: "linear-gradient(180deg, transparent 0%, #000 26%)" }} />
              </motion.div>
            </motion.div>
            {/* a soft dark patch behind the heading, over the flower corner */}
            <div className="pointer-events-none absolute left-0 top-0" style={{ width: "62%", height: "12%", background: "radial-gradient(ellipse at 18% 50%, rgba(45,12,2,0.62), rgba(45,12,2,0) 72%)" }} />
            {/* soft vignette keeps the lettering readable */}
            <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 30%, rgba(0,0,0,0) 40%, rgba(25,6,0,0.35) 100%)" }} />

            <motion.div className="absolute inset-0" style={{ y: hopY }}>
            <div className="absolute left-1/2" style={{ top: "3.4%", width: "min(100cqw, calc(100svh * 0.757))", transform: "translateX(-50%)", containerType: "inline-size" }}>
              <div className="text-center" style={{ color: "#f1dbb2", fontFamily: "var(--font-cormorant), serif", textShadow: "0 1px 3px rgba(30,8,0,0.9), 0 2px 12px rgba(30,8,0,0.7)", padding: "0 7cqw" }}>
                <motion.div initial={{ opacity: 0, y: -8 }} animate={namesOn ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }} transition={{ duration: 1.2 }} style={{ fontSize: "5.4cqw", letterSpacing: "0.38em", fontWeight: 600, paddingLeft: "0.38em", color: "#fff1d0" }}>SAVE THE DATE</motion.div>
                <motion.div initial={{ opacity: 0 }} animate={namesOn ? { opacity: 1 } : { opacity: 0 }} transition={{ duration: 1.2, delay: 0.5 }} style={{ fontSize: "4.6cqw", fontStyle: "italic", marginTop: "1cqw", color: "#e8cf9e" }}>for the wedding of</motion.div>
                {[
                  { name: "Stuti", lines: "Granddaughter of Shrimati Ganga Devi and Late Gauri Datt Kandpal\nDaughter of Srimati Sarita Kandpal and Shri Shekhar Chandra Kandpal", d: 0.9 },
                  { name: "Abhishek", lines: "Son of Shrimati Snehlata Chaudhary and Shri Sanjay Chaudhary", d: 2.6 },
                ].map((p, row) => (
                  <div key={p.name}>
                    {row === 1 && <motion.div initial={{ opacity: 0, scale: 0.6 }} animate={namesOn ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }} transition={{ delay: 2.1, duration: 0.8 }} style={{ fontSize: "6cqw", fontStyle: "italic", color: "#e0b95c", margin: "2.2cqw 0 0.4cqw" }}>And</motion.div>}
                    <motion.h2 style={{ fontSize: "11cqw", lineHeight: 1.05, fontWeight: 500, letterSpacing: "0.07em", marginTop: row === 0 ? "1.6cqw" : 0, color: "#f6e4bd", textTransform: "uppercase" }} initial={{ opacity: 0, y: "3cqw", filter: "blur(8px)" }} animate={namesOn ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: "3cqw", filter: "blur(8px)" }} transition={{ delay: p.d, duration: 1.4, ease: "easeOut" }}>{p.name}</motion.h2>
                    <motion.p initial={{ opacity: 0 }} animate={namesOn ? { opacity: 1 } : { opacity: 0 }} transition={{ delay: p.d + 0.9, duration: 1.2 }} style={{ fontSize: "2.8cqw", lineHeight: 1.5, fontStyle: "italic", color: "#ead7ae", marginTop: "1cqw", whiteSpace: "pre", margin: "1cqw -3cqw 0" }}>({p.lines})</motion.p>
                  </div>
                ))}
                <motion.div className="mx-auto flex items-center justify-center" style={{ gap: "2.4cqw", marginTop: "3.4cqw", width: "64cqw" }} initial={{ opacity: 0 }} animate={namesOn ? { opacity: 1 } : { opacity: 0 }} transition={{ delay: 4.2, duration: 1 }}>
                  <span style={{ height: 1, flex: 1, background: "linear-gradient(90deg, transparent, #d9a93a)" }} /><span style={{ color: "#e0b95c", fontSize: "5cqw" }}>❖</span><span style={{ height: 1, flex: 1, background: "linear-gradient(270deg, transparent, #d9a93a)" }} />
                </motion.div>
              </div>
              <div className="relative" style={{ marginTop: "0cqw", pointerEvents: "auto" }}>
                <HScrollDate enabled={dateReady} unit={0.51} light hint="Pull to unroll the date" />
              </div>
            </div>
            </motion.div>

            {/* a small glowing chevron near the foot of the screen, bouncing downward; it fades away as they start to scroll */}
            <motion.div className="pointer-events-none absolute inset-x-0 flex justify-center" style={{ top: "calc(100svh - max(11svh, 84px))", opacity: cueOpacity }} aria-hidden>
              <motion.div initial={{ opacity: 0 }} animate={dateReady ? { opacity: 1 } : { opacity: 0 }} transition={{ delay: 1.5, duration: 1 }}>
                <motion.svg viewBox="0 0 24 24" width="48" height="48" style={{ filter: "drop-shadow(0 0 6px rgba(255,214,120,0.85)) drop-shadow(0 1px 3px rgba(30,8,0,0.8))" }} animate={{ y: [0, 12, 0], opacity: [0.45, 1, 0.45] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}>
                  <path d="M5 8 L12 15 L19 8" fill="none" stroke="#ffe9a8" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                </motion.svg>
              </motion.div>
            </motion.div>

          </div>

          {/* flowers showering over the whole page */}
          <motion.div className="absolute inset-0" style={{ opacity: showerOpacity }}>{portal && <FlowerShower />}</motion.div>
                  </div>
        </motion.div>

      {/* aesthetic border around the finished frame */}
      <FrameBorder show={portal} storyP={storyP} />

      {/* the "Shadi Wala Ghar" banner — hangs from the top of the loading page, above the flower spinner; it lifts away when the camera starts flying */}
      <div className="pointer-events-none absolute left-1/2 z-10 -translate-x-1/2" style={{ top: 0, width: "min(94cqw, 520px)" }}>
        <div className="mx-auto" style={{ marginTop: "1svh" }}>
          {/* the invocation, above the banner with a little gap; it dissolves once the zoom begins */}
          <motion.p className="font-deva text-center" style={{ marginBottom: "3.4cqw", fontSize: "5cqw", lineHeight: 1.3, color: "#7a4716", textShadow: "0 1px 0 rgba(255,255,255,0.7), 0 0 10px rgba(255,246,222,0.95)", letterSpacing: "0.04em" }} initial={{ opacity: 0 }} animate={{ opacity: camera ? 0 : 1 }} transition={camera ? { duration: 1.4, ease: "easeIn" } : { delay: 1.4, duration: 1.4 }}>
            || ॐ श्री गणेशाय नमः ||
          </motion.p>
          <FlowerBanner text="Shadi Wala Ghar" show={!camera} />
          {/* loading spinner, made of flowers — in the flow under the banner, so it can never hide behind it */}
          <motion.div className="pointer-events-none mx-auto" style={{ width: "14%", marginTop: "1.6cqw" }} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: fly ? 0 : 1, scale: fly ? 0.8 : 1 }} transition={{ duration: fly ? 0.7 : 0.9, delay: fly ? 0 : 1.2 }}>
            <FlowerSpinner />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
