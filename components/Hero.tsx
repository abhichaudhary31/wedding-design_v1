"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Garland from "./Garland";
import Ganesh from "./Ganesh";
import { Word } from "./Names";
import { Abhishek, Bubble, Stuti, type Arm, type ArmL, type Mood } from "./People";
import Scene from "./Scene";

type Line = { who: "groom" | "bride"; text: string; mood: Mood; mood2: Mood; gesture?: boolean };

// the playful banter — teasing each other
const BANTER: Line[] = [
  { who: "groom", text: "देखा? मेरा नाम पहले आया! 😎", mood: "smirk", mood2: "shock", gesture: true },
  { who: "bride", text: "हाँ हाँ… पर कहानी की हीरोइन मैं हूँ! 💅", mood: "smirk", mood2: "smirk", gesture: true },
  { who: "groom", text: "और शॉपिंग की क्वीन भी! 🛍️", mood: "laugh", mood2: "shock" },
  { who: "bride", text: "ज़्यादा बोला तो वापस पहाड़ भेज दूँगी! 🏔️", mood: "wink", mood2: "laugh", gesture: true },
  { who: "groom", text: "ना ना! मैं तो मुज़फ्फरनगर का गन्ना हूँ — मीठा! 🌾", mood: "smile", mood2: "laugh" },
  { who: "bride", text: "ओ हो! बस कर हो, मिठ्ठू! 😂", mood: "laugh", mood2: "laugh" },
];

function Board({ name, side }: { name: string; side: "left" | "right" }) {
  return (
    <motion.div
      className={`absolute bottom-full z-30 ${side === "left" ? "mb-[26px]" : "mb-[2px]"}`}
      style={side === "left" ? { left: "calc(100% - 24px)", rotate: -4 } : { right: "calc(100% - 24px)", rotate: 4 }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -90, scale: 0.55, transition: { duration: 0.9, ease: "easeIn" } }}
    >
      <div className="w-[min(28cqw,112px)] rounded-xl border-2 border-gold bg-gradient-to-b from-[#0d3b36] to-night px-2 py-1.5 text-center shadow-[0_0_24px_rgba(242,199,92,0.5)]">
        <span className="font-script gold-text block text-[clamp(1.35rem,6.4cqw,1.9rem)] leading-tight">{name}</span>
      </div>
      <div className="mx-auto h-5 w-[5px] rounded-b bg-gradient-to-b from-gold to-[#8a5a12]" />
    </motion.div>
  );
}

export default function Hero({ open }: { open: boolean }) {
  const heroRef = useRef<HTMLElement>(null);
  const ganeshRef = useRef<HTMLDivElement>(null);
  const [ganeshY, setGaneshY] = useState(0);
  const [ganeshS, setGaneshS] = useState(2.3);
  const [phase, setPhase] = useState<"wait" | "ganesh" | "settle" | "walk" | "names" | "banter">("wait");
  const [boards, setBoards] = useState(false);
  const [armUp, setArmUp] = useState(false);
  const [showA, setShowA] = useState(false);
  const [showAmp, setShowAmp] = useState(false);
  const [showB, setShowB] = useState(false);
  const [showTag, setShowTag] = useState(false);
  const [turned, setTurned] = useState(false);
  const [gather, setGather] = useState(0);
  const [stepping, setStepping] = useState(false);
  const groomEl = useRef<HTMLDivElement>(null);
  const brideEl = useRef<HTMLDivElement>(null);
  const [line, setLine] = useState<number>(-1);

  useEffect(() => {
    if (!open) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, fn: () => void) => timers.push(setTimeout(fn, ms));

    // Ganesh ji appears large in the middle of the page…
    at(150, () => {
      const hero = heroRef.current, g = ganeshRef.current;
      if (hero && g) {
        const hr = hero.getBoundingClientRect(), gr = g.getBoundingClientRect();
        const finalCenter = gr.top - hr.top + gr.height / 2;
        setGaneshY(hr.height * 0.4 - finalCenter);
        // same size as the framed Ganesh at the end of the opening (55% of the screen height, at most 80% of its width)
        setGaneshS(Math.min((0.55 * hr.height) / (gr.height / 2.3), (0.8 * hr.width) / (gr.width / 2.3)));
      }
      setPhase("ganesh");
    });
    // …then smoothly settles to the top
    at(2900, () => { setGaneshY(0); setPhase("settle"); });
    // the couple walk in carrying their names
    at(4800, () => { setPhase("walk"); setBoards(true); setArmUp(true); });
    // names are placed
    at(7900, () => { setPhase("names"); setBoards(false); setArmUp(false); setShowA(true); });
    at(8500, () => setShowB(true));
    at(9000, () => setShowAmp(true));
    at(9900, () => setShowTag(true));
    // they step toward each other…
    at(10200, () => {
      const g = groomEl.current?.getBoundingClientRect(), b = brideEl.current?.getBoundingClientRect();
      if (g && b) setGather(Math.max(0, (b.left - g.right - 26) / 2));
      setStepping(true);
    });
    at(12000, () => setStepping(false));
    // …turn toward each other and tease
    at(12200, () => { setPhase("banter"); setTurned(true); });
    BANTER.forEach((_, i) => at(13000 + i * 3300, () => setLine(i)));
    at(13000 + BANTER.length * 3300, () => setLine(-1));

    return () => timers.forEach(clearTimeout);
  }, [open]);

  const walking = phase === "walk" || stepping;
  const speaker = line >= 0 ? BANTER[line] : undefined;
  const groomSpeaks = speaker?.who === "groom";
  const brideSpeaks = speaker?.who === "bride";
  const groomMood: Mood = turned ? (groomSpeaks ? speaker!.mood : speaker ? speaker.mood2 : "smile") : "smile";
  const brideMood: Mood = turned ? (brideSpeaks ? speaker!.mood : speaker ? speaker.mood2 : "smile") : "smile";
  const groomArm: Arm = armUp ? "up" : groomSpeaks && speaker?.gesture ? "wag" : "down";
  const brideArm: ArmL = armUp ? "up" : brideSpeaks && speaker?.gesture ? "point" : "down";
  const groomIn = phase === "walk" || phase === "names" || phase === "banter";

  return (
    <section ref={heroRef} className="relative flex min-h-[100svh] flex-col items-center overflow-hidden px-4 pt-[4svh] text-center" style={{ ["--h" as string]: "clamp(170px, 29svh, 340px)" }}>
      <Scene />
      <Garland count={12} />

      {/* Ganesh ji + mantra */}
      <motion.div
        ref={ganeshRef}
        className="relative z-20 flex flex-col items-center"
        initial={{ opacity: 0, scale: 2.3, y: 0 }}
        animate={phase === "wait" ? { opacity: 0, scale: ganeshS, y: ganeshY } : phase === "ganesh" ? { opacity: 1, scale: ganeshS, y: ganeshY } : { opacity: 1, scale: 1, y: 0 }}
        transition={phase === "settle" ? { duration: 1.9, ease: [0.45, 0, 0.2, 1] } : { duration: 1.4, ease: "easeOut" }}
      >
        <motion.div animate={{ filter: ["drop-shadow(0 0 14px rgba(242,199,92,0.6))", "drop-shadow(0 0 30px rgba(255,236,170,0.95))", "drop-shadow(0 0 14px rgba(242,199,92,0.6))"] }} transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}>
          <Ganesh className="h-[clamp(110px,18svh,180px)] w-auto" />
        </motion.div>
        <p className="font-deva gold-text mt-3 text-2xl drop-shadow-lg">ॐ श्री गणेशाय नमः</p>
      </motion.div>

      {/* names, brought by the couple */}
      <div className="relative z-10 mt-4 flex flex-col items-center drop-shadow-[0_4px_18px_rgba(0,20,30,0.6)]">
        <h1 className="font-script flex flex-col items-center justify-center @2xl:flex-row @2xl:gap-4" style={{ fontSize: "clamp(3rem, 12cqw, 6.5rem)", lineHeight: 1.3 }}>
          <Word text="Abhishek" show={showA} delay={0} />
          <motion.span className="gold-text block px-2" style={{ fontSize: "0.55em", lineHeight: 1.2 }} initial={{ opacity: 0, scale: 0 }} animate={showAmp ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }} transition={{ type: "spring", stiffness: 120 }}>
            &amp;
          </motion.span>
          <Word text="Stuti" show={showB} delay={0} />
        </h1>
        <motion.p className="mt-1 text-lg italic tracking-[0.3em] text-white" initial={{ opacity: 0, y: 10 }} animate={showTag ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }} transition={{ duration: 1 }}>
          ARE GETTING MARRIED
        </motion.p>
      </div>

      {/* the couple */}
      <div className="relative z-10 mt-auto flex w-full items-end justify-between px-[3%] pb-[1.5svh]" style={{ height: "calc(var(--h) * 1.14 + 4svh)" }}>
        {/* groom (left) */}
        <motion.div
          ref={groomEl}
          className="relative"
          style={{ height: "calc(var(--h) * 1.14)", perspective: 700 }}
          initial={{ x: "-60vw", opacity: 0 }}
          animate={groomIn ? { x: gather, opacity: 1 } : { x: "-60vw", opacity: 0 }}
          transition={{ duration: phase === "walk" ? 2.9 : 1.6, ease: "easeInOut" }}
        >
          <AnimatePresence>{groomSpeaks && <Bubble key={`g${line}`} text={speaker!.text} align="left" />}</AnimatePresence>
          <AnimatePresence>{boards && <Board key="b-a" name="Abhishek" side="left" />}</AnimatePresence>
          <motion.div className="h-full origin-bottom" animate={{ y: walking ? [0, -9, 0] : [0, -4, 0], rotateY: turned ? 32 : 0, rotate: turned ? 2 : 0 }} transition={{ y: { duration: walking ? 0.6 : 2, repeat: Infinity, ease: "easeInOut" }, rotateY: { duration: 0.9 }, rotate: { duration: 0.9 } }}>
            <Abhishek walking={walking} arm={groomArm} hands="free" mood={groomMood} look={turned ? 1 : 0} />
          </motion.div>
          <div className="absolute -bottom-1 left-1/2 h-3 w-[70%] -translate-x-1/2 rounded-full bg-black/35 blur-md" />
        </motion.div>

        {/* bride (right) */}
        <motion.div
          ref={brideEl}
          className="relative"
          style={{ height: "var(--h)", perspective: 700 }}
          initial={{ x: "60vw", opacity: 0 }}
          animate={groomIn ? { x: -gather, opacity: 1 } : { x: "60vw", opacity: 0 }}
          transition={{ duration: phase === "walk" ? 2.9 : 1.6, ease: "easeInOut" }}
        >
          <AnimatePresence>{brideSpeaks && <Bubble key={`b${line}`} text={speaker!.text} align="right" />}</AnimatePresence>
          <AnimatePresence>{boards && <Board key="b-b" name="Stuti" side="right" />}</AnimatePresence>
          <motion.div className="h-full origin-bottom" animate={{ y: walking ? [0, -9, 0] : [0, -4, 0], rotateY: turned ? -32 : 0, rotate: turned ? -2 : 0 }} transition={{ y: { duration: walking ? 0.6 : 2, repeat: Infinity, ease: "easeInOut", delay: 0.2 }, rotateY: { duration: 0.9 }, rotate: { duration: 0.9 } }}>
            <Stuti walking={walking} hands="free" armL={brideArm} mood={brideMood} look={turned ? -1 : 0} />
          </motion.div>
          <div className="absolute -bottom-1 left-1/2 h-3 w-[70%] -translate-x-1/2 rounded-full bg-black/35 blur-md" />
        </motion.div>
      </div>

      <motion.p className="absolute bottom-[0.8svh] z-20 text-xs tracking-widest text-gold-soft/80" initial={{ opacity: 0 }} animate={{ opacity: phase === "banter" ? 1 : 0 }} transition={{ delay: 1 }}>
        ↓ scroll
      </motion.p>
    </section>
  );
}
