"use client";
import { motion } from "framer-motion";
import EventArt from "./EventArt";

const MAPS = "https://maps.app.goo.gl/y3p59MU9RYp36T6k9?g_st=ic";

type Frame = { note?: string; ink?: string; id: string; img: string; w: number; h: number; hi: string; top: string; date: string; title: string; titleColor: string; line: string; shadow?: string };

// One full-screen illustrated frame per function. Each frame's header is painted in the colour of its picture, so the
// text sits on the artwork without a seam, and each frame fades in over the one before it.
const FRAMES: Frame[] = [
  { id: "ganesh", img: "ganesh", w: 1132, h: 1524, hi: "#834623", top: "#834623", ink: "#fff3d8", date: "15th Feb 2027", title: "Ganesh Puja", titleColor: "#ffd9a0", line: "9:00 AM ONWARDS", note: "(at residence)" },
  { id: "sangeet", img: "sangeet", w: 768, h: 1376, hi: "#aa7464", top: "#aa7464", ink: "#fff3d8", date: "15th Feb 2027", title: "Sangeet", titleColor: "#ffd2e6", line: "12:30 PM ONWARDS" },
  { id: "mehndi", img: "mehndi", w: 1132, h: 1228, hi: "#626879", top: "#626879", ink: "#fff3d8", date: "15th Feb 2027", title: "Mehndi", titleColor: "#ffd9e8", line: "6:00 PM ONWARDS" },
  { id: "haldi", img: "haldi", w: 1132, h: 1260, hi: "#c78c43", top: "#c78c43", date: "16th Feb 2027", title: "Haldi", titleColor: "#fbe84a", line: "9:00 AM ONWARDS", shadow: "0 1px 0 rgba(120,70,0,0.9), 0 0 12px rgba(120,70,0,0.55)" },
    { id: "suwal", img: "suwal", w: 768, h: 1119, hi: "#554432", top: "#554432", ink: "#fff3d8", date: "16th Feb 2027", title: "Suwal Pathai", titleColor: "#ffd9a0", line: "10:30 AM ONWARDS" },
  { id: "wedding", img: "wedding", w: 848, h: 1264, hi: "#855331", top: "#855331", ink: "#fff3d8", date: "16th Feb 2027", title: "Wedding", titleColor: "#ffd9a0", line: "BARAAT SWAGAT · 7:00 PM" },
];

const sans = { fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" } as const;

function FrameView({ f, first, last }: { f: Frame; first: boolean; last: boolean }) {
  // the top of every frame dissolves into the one above; only the very last one also dissolves at its foot
  const mask = "linear-gradient(180deg, transparent 0%, #000 14%)";
  return (
    <article className="relative" style={{ marginTop: first ? 0 : "-11svh", WebkitMaskImage: mask, maskImage: mask, containerType: "inline-size" }} aria-label={`${f.title}, ${f.date}, ${f.line}`}>
      <div className="relative z-10 px-[6cqw] text-center" style={{ background: `linear-gradient(180deg, ${f.hi} 0%, ${f.top} 100%)`, paddingTop: first ? "17svh" : "20svh", paddingBottom: "5cqw" }}>
        <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-12% 0px" }} transition={{ duration: 0.9, ease: "easeOut" }}>
          <div style={{ ...sans, fontWeight: 800, fontSize: "5.4cqw", color: f.ink ?? "#1c1410", letterSpacing: "0.01em", textShadow: f.ink ? "0 1px 8px rgba(10,10,30,0.7)" : undefined }}>{f.date}</div>
          <h3 className="font-script" style={{ fontSize: "17cqw", lineHeight: 1.12, color: f.titleColor, textShadow: f.shadow ?? "0 1px 0 rgba(255,255,255,0.35)", margin: "1cqw 0 2cqw" }}>{f.title}</h3>
          <div style={{ ...sans, fontWeight: 800, fontSize: "5.2cqw", color: f.ink ?? "#2a2018", letterSpacing: "0.03em", textShadow: f.ink ? "0 1px 8px rgba(10,10,30,0.7)" : undefined }}>{f.note ? <span style={{ display: "inline-block", textAlign: "center" }}>{f.line}<span style={{ display: "block", fontWeight: 600, fontSize: "3.4cqw", letterSpacing: "0.02em", opacity: 0.9, marginTop: "0.6cqw" }}>{f.note}</span></span> : f.line}</div>
        </motion.div>
      </div>
      <div className="relative">
        <motion.div initial={{ scale: 1.04, opacity: 0.6 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true, margin: "-8% 0px" }} transition={{ duration: 1.4, ease: "easeOut" }}><EventArt id={f.img} /></motion.div>
      </div>
    </article>
  );
}

export default function EventFrames() {
  return (
    <section className="relative" style={{ marginTop: "-12svh", marginInline: "calc(-1 * (min(5.2cqw, 26px) + 16px))" }} aria-label="The functions">
      {FRAMES.map((f, i) => (<FrameView key={f.id} f={f} first={i === 0} last={i === FRAMES.length - 1} />))}

      {/* the location of all the functions, with a link that opens Google Maps */}
      <div className="relative px-[6cqw] pb-[6cqw] pt-[3cqw] text-center" style={{ background: "linear-gradient(180deg, #855331 0%, #5a3820 100%)", containerType: "inline-size" }}>
        <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 0.9, ease: "easeOut" }}>
          <h3 className="font-script" style={{ fontSize: "16cqw", lineHeight: 1.12, color: "#ffd9a0", textShadow: "0 1px 0 rgba(255,255,255,0.25)", margin: "0 0 2cqw" }}>Location</h3>
          <div style={{ ...sans, fontWeight: 800, fontSize: "4.6cqw", lineHeight: 1.35, color: "#fff3d8", letterSpacing: "0.02em", margin: "0 0 4cqw", textShadow: "0 1px 8px rgba(10,10,30,0.7)" }}>
            Lakshmi Banquet Hall
            <span style={{ display: "block", fontWeight: 600, fontSize: "3.8cqw", opacity: 0.95, marginTop: "0.8cqw" }}>Near Block Office, Kathghariya, Haldwani</span>
          </div>
          <a href={MAPS} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-[2.4cqw] rounded-full border-2 border-[#f6dca0] bg-[#2a1608]/70 px-[6cqw] py-[3cqw] text-[#fff2d0] shadow-lg backdrop-blur-sm" style={{ ...sans, fontSize: "4.4cqw", fontWeight: 700, letterSpacing: "0.03em" }} aria-label="Open the venue location in Google Maps">
            <span aria-hidden>📍</span><span>Open in Google Maps</span><span aria-hidden>↗</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
