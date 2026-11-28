"use client";
import { motion } from "framer-motion";
import EventArt from "./EventArt";

const MAPS = "https://maps.app.goo.gl/y3p59MU9RYp36T6k9?g_st=ic";

type Frame = { ink?: string; id: string; img: string; w: number; h: number; hi: string; top: string; date: string; title: string; titleColor: string; line: string; shadow?: string };

// One full-screen illustrated frame per function. Each frame's header is painted in the colour of its picture, so the
// text sits on the artwork without a seam, and each frame fades in over the one before it.
const FRAMES: Frame[] = [
  { id: "mehndi", img: "mehndi", w: 1132, h: 1228, hi: "#626979", top: "#626979", ink: "#fff3d8", date: "15th Feb 2027", title: "Mehndi", titleColor: "#ffd9e8", line: "6:00 PM ONWARDS" },
  { id: "haldi", img: "haldi", w: 1132, h: 1260, hi: "#cb8e50", top: "#cb8e50", date: "16th Feb 2027", title: "Haldi", titleColor: "#fbe84a", line: "9:00 AM ONWARDS", shadow: "0 1px 0 rgba(120,70,0,0.9), 0 0 12px rgba(120,70,0,0.55)" },
  { id: "ganesh", img: "ganesh", w: 1132, h: 1524, hi: "#f8dea6", top: "#f8dea6", date: "16th Feb 2027", title: "Ganesh Puja", titleColor: "#7b1020", line: "10:30 AM ONWARDS" },
  { id: "suwal", img: "suwal", w: 1132, h: 1512, hi: "#fbfbfb", top: "#fbfbfb", date: "16th Feb 2027", title: "Suwal Pathai", titleColor: "#7b1020", line: "10:30 AM ONWARDS" },
];

const sans = { fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" } as const;

function FrameView({ f, first, last }: { f: Frame; first: boolean; last: boolean }) {
  // the top of every frame dissolves into the one above; only the very last one also dissolves at its foot
  const mask = last ? "linear-gradient(180deg, transparent 0%, #000 14%, #000 82%, transparent 100%)" : "linear-gradient(180deg, transparent 0%, #000 14%)";
  return (
    <article className="relative" style={{ marginTop: first ? 0 : "-11svh", WebkitMaskImage: mask, maskImage: mask, containerType: "inline-size" }} aria-label={`${f.title}, ${f.date}, ${f.line}`}>
      <div className="relative z-10 px-[6cqw] text-center" style={{ background: `linear-gradient(180deg, ${f.hi} 0%, ${f.top} 100%)`, paddingTop: first ? "17svh" : "20svh", paddingBottom: "5cqw" }}>
        <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-12% 0px" }} transition={{ duration: 0.9, ease: "easeOut" }}>
          <div style={{ ...sans, fontWeight: 800, fontSize: "5.4cqw", color: f.ink ?? "#1c1410", letterSpacing: "0.01em", textShadow: f.ink ? "0 1px 8px rgba(10,10,30,0.7)" : undefined }}>{f.date}</div>
          <h3 className="font-script" style={{ fontSize: "17cqw", lineHeight: 1.12, color: f.titleColor, textShadow: f.shadow ?? "0 1px 0 rgba(255,255,255,0.35)", margin: "1cqw 0 2cqw" }}>{f.title}</h3>
          <div style={{ ...sans, fontWeight: 800, fontSize: "5.2cqw", color: f.ink ?? "#2a2018", letterSpacing: "0.03em", textShadow: f.ink ? "0 1px 8px rgba(10,10,30,0.7)" : undefined }}>{f.line}</div>
        </motion.div>
      </div>
      <div className="relative">
        <motion.div initial={{ scale: 1.04, opacity: 0.6 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true, margin: "-8% 0px" }} transition={{ duration: 1.4, ease: "easeOut" }}><EventArt id={f.img} /></motion.div>
        <a href={MAPS} target="_blank" rel="noopener noreferrer" className="absolute left-1/2 flex -translate-x-1/2 items-center gap-[2cqw] rounded-full border border-[#f6dca0]/70 bg-[#2a1608]/70 px-[4.2cqw] py-[2cqw] text-[#fff2d0] shadow-lg backdrop-blur-sm" style={{ ...sans, bottom: "2.4cqw", fontSize: "3.4cqw", fontWeight: 600, letterSpacing: "0.03em", whiteSpace: "nowrap" }}>
          <span aria-hidden>📍</span><span>Venue · Open in Maps</span><span aria-hidden>↗</span>
        </a>
      </div>
    </article>
  );
}

export default function EventFrames() {
  return (
    <section className="relative" style={{ marginTop: "-12svh", marginInline: "calc(-1 * (min(5.2cqw, 26px) + 16px))" }} aria-label="The functions">
      {FRAMES.map((f, i) => (<FrameView key={f.id} f={f} first={i === 0} last={i === FRAMES.length - 1} />))}
    </section>
  );
}
