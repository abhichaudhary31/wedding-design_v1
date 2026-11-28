"use client";
import { motion, useMotionValue, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

const chapters = [
  { emoji: "🏔️", title: "Devbhoomi ki Beti", sub: "Stuti · Uttarakhand", kumaoni: "पहाड़ै की चेली, हिमाल जसि निर्मल।", text: "Born among the deodars and Himalayan mist of Devbhoomi Uttarakhand, Stuti grew up on Kumaoni lullabies, bal mithai and the crisp air of the hills." },
  { emoji: "🌾", title: "Muzaffarnagar ka Chhora", sub: "Abhishek · Uttar Pradesh", kumaoni: "गन्ने के खेतों की मिट्टी, और दिल में पूरी यारी।", text: "Raised in the sugarcane country of Muzaffarnagar, Abhishek carried home-cooked warmth, big-hearted humour and a dream of building a life full of laughter." },
  { emoji: "💞", title: "Do Dil, Ek Raasta", sub: "Two hearts · One path", kumaoni: "द्वि अलग-अलग जाग, पर एक जागै मिलि गाय।", text: "Two very different hometowns, two different languages of love — yet their paths crossed, a friendship bloomed, and the heart said: this is home." },
  { emoji: "💍", title: "Pahaad se Maidaan tak", sub: "Two families · One forever", kumaoni: "हिमाल और गंगा-जमुना, आज एक है गाय।", text: "The hills met the plains. With the blessings of both families, Stuti and Abhishek are ready for the saat phere — and want you there for every step." },
];

const BLOOM = [
  { p: "#ff9f1c", e: "#e07a00", c: "#8a3b00", n: 9, w: 3.6 },
  { p: "#f7a8b8", e: "#e47892", c: "#7a1f3a", n: 5, w: 6.2 },
  { p: "#ffffff", e: "#e0d6c0", c: "#d9a93a", n: 6, w: 4.4 },
  { p: "#ff8fa3", e: "#e0607a", c: "#7a1f3a", n: 5, w: 6 },
];

function Bloom({ k, r }: { k: number; r: number }) {
  const b = BLOOM[k % BLOOM.length];
  return (
    <g>
      <circle r={r * 1.15} fill="#fff7d6" opacity="0.55" />
      {Array.from({ length: b.n }, (_, i) => (<ellipse key={i} cx="0" cy={-r * 0.55} rx={r * (b.w / 9)} ry={r * 0.62} fill={b.p} stroke={b.e} strokeWidth="0.8" transform={`rotate(${(i * 360) / b.n})`} />))}
      <circle r={r * 0.27} fill={b.c} /><circle cx={-r * 0.08} cy={-r * 0.08} r={r * 0.09} fill="#fff" opacity="0.7" />
    </g>
  );
}

const CX = 28;
const wave = (y: number) => CX + Math.sin(y / 46) * 11;

// A flowering vine grows down the side of the story as you scroll; a butterfly flies at its tip,
// and a blossom opens at every chapter it reaches.
function Vine({ height, nodes, progress }: { height: number; nodes: number[]; progress: ReturnType<typeof useMotionValue<number>> }) {
  const pathRef = useRef<SVGPathElement>(null);
  const bx = useMotionValue(CX), by = useMotionValue(0), rot = useMotionValue(0);
  const [curY, setCurY] = useState(0);

  const d = (() => {
    let s = `M${CX} 0`;
    for (let y = 6; y <= height; y += 6) s += ` L${wave(y).toFixed(1)} ${y}`;
    return s;
  })();

  useMotionValueEvent(progress, "change", (v) => {
    const el = pathRef.current;
    if (!el || !height) return;
    const total = el.getTotalLength();
    const len = Math.max(0.01, Math.min(1, v)) * total;
    const p = el.getPointAtLength(len), q = el.getPointAtLength(Math.min(total, len + 3));
    bx.set(p.x); by.set(p.y);
    rot.set((Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI - 90);
    const rounded = Math.round((v * height) / 14) * 14;
    setCurY((c) => (c === rounded ? c : rounded));
  });

  // keep the butterfly at the start when the vine is first measured
  useEffect(() => { by.set(0); }, [by, height]);

  return (
    <svg className="pointer-events-none absolute left-0 top-0 h-full overflow-visible @2xl:left-1/2 @2xl:-translate-x-1/2" width="56" viewBox={`0 0 56 ${height || 1}`} preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id="vine-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6fbf4a" /><stop offset="1" stopColor="#2f8a3c" /></linearGradient>
      </defs>
      {/* faint track the vine will grow along */}
      <path d={d} fill="none" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="1 7" strokeLinecap="round" />
      {/* the vine itself */}
      <motion.path ref={pathRef} d={d} fill="none" stroke="url(#vine-g)" strokeWidth="4" strokeLinecap="round" style={{ pathLength: progress }} />
      {/* leaves along the vine, appearing as it passes */}
      {Array.from({ length: Math.floor(height / 64) }, (_, i) => {
        const y = 40 + i * 64, x = wave(y), side = i % 2 ? 1 : -1;
        const on = curY > y;
        return (
          <motion.g key={i} initial={false} animate={{ scale: on ? 1 : 0, opacity: on ? 1 : 0 }} transition={{ type: "spring", stiffness: 160, damping: 12 }} style={{ x, y, originX: 0, originY: 0 }}>
            <path d={`M0 0 Q${side * 10} -9 ${side * 20} -4 Q${side * 10} 5 0 0Z`} fill="#5fb04a" stroke="#2f7a38" strokeWidth="0.8" />
            <path d={`M0 0 L${side * 15} -3`} stroke="#2f7a38" strokeWidth="0.7" />
          </motion.g>
        );
      })}
      {/* a blossom opens at each chapter */}
      {nodes.map((y, i) => (
        <motion.g key={i} initial={false} animate={{ scale: curY >= y - 6 ? 1 : 0, rotate: curY >= y - 6 ? 0 : -90 }} transition={{ type: "spring", stiffness: 110, damping: 9 }} style={{ x: wave(y), y, originX: 0, originY: 0 }}>
          <Bloom k={i} r={15} />
        </motion.g>
      ))}
      {/* the butterfly at the growing tip */}
      <motion.g style={{ x: bx, y: by, rotate: rot, originX: 0, originY: 0 }}>
        <circle r="13" fill="#fff3c4" opacity="0.5" />
        <g className="flap">
          <path d="M0 0 C-14 -16 -22 -6 -17 4 C-14 10 -5 8 0 2Z" fill="#ffb347" stroke="#c2570c" strokeWidth="0.8" />
          <path d="M0 0 C14 -16 22 -6 17 4 C14 10 5 8 0 2Z" fill="#ff7b9c" stroke="#a21f4a" strokeWidth="0.8" />
          <path d="M0 2 C-10 4 -12 14 -6 16 C-2 14 0 8 0 2Z" fill="#ffd166" stroke="#c2570c" strokeWidth="0.7" />
          <path d="M0 2 C10 4 12 14 6 16 C2 14 0 8 0 2Z" fill="#ff9fb2" stroke="#a21f4a" strokeWidth="0.7" />
          <circle cx="-9" cy="-4" r="2.2" fill="#fff" opacity="0.8" /><circle cx="9" cy="-4" r="2.2" fill="#fff" opacity="0.8" />
        </g>
        <ellipse cx="0" cy="3" rx="1.6" ry="8" fill="#4a2a10" />
        <path d="M0 -4 Q-3 -10 -6 -11 M0 -4 Q3 -10 6 -11" stroke="#4a2a10" strokeWidth="0.9" fill="none" />
      </motion.g>
    </svg>
  );
}

export default function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const [nodes, setNodes] = useState<number[]>([]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 62%", "end 52%"] });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      setHeight(el.offsetHeight);
      setNodes([...el.querySelectorAll<HTMLElement>("[data-ch]")].map((c) => c.offsetTop + 44));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section className="relative pb-[8svh] pt-[6svh]">
      <Reveal className="mx-auto mb-14 max-w-md rounded-[2rem] border-2 border-[#c58a12] bg-[#fff6dc]/94 px-6 py-7 text-center shadow-[inset_0_0_0_3px_#fff2c4,inset_0_0_0_5px_rgba(40,52,130,0.6),0_10px_24px_rgba(120,40,0,0.35)] backdrop-blur-sm">
        <p className="font-deva text-2xl text-[#a31524]">हमारी कहानी · हमरि कहाणि</p>
        <h2 className="font-script mt-1 py-2 text-6xl leading-[1.3] text-[#1f2a6b]">Our Story</h2>
      </Reveal>

      <div ref={ref} className="relative mx-auto max-w-4xl">
        {height > 0 && <Vine height={height} nodes={nodes} progress={scrollYProgress} />}
        {chapters.map((c, i) => (
          <div key={i} data-ch className={`relative mb-[14svh] flex pl-[3.6rem] @2xl:pl-0 ${i % 2 ? "@2xl:justify-end" : "@2xl:justify-start"}`} style={{ top: 0 }}>
            <Reveal x={i % 2 ? 60 : -60} y={0} className="w-full @2xl:w-[44%]">
              <div className="rounded-3xl border-2 border-[#c58a12] bg-gradient-to-b from-[#fffaf0]/96 to-[#ffe9b0]/96 p-5 shadow-[inset_0_0_0_3px_#fff2c4,inset_0_0_0_5px_rgba(40,52,130,0.6),0_10px_24px_rgba(120,40,0,0.35)] backdrop-blur-sm">
                <motion.div className="text-5xl" whileInView={{ rotate: [0, -12, 12, 0], scale: [1, 1.25, 1] }} viewport={{ once: true }} transition={{ duration: 1 }}>{c.emoji}</motion.div>
                <h3 className="mt-2 text-3xl font-semibold leading-snug text-[#1f2a6b]" style={{ fontFamily: "var(--font-cormorant), serif" }}>{c.title}</h3>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9a7a4a]">{c.sub}</p>
                <p className="font-deva mt-3 text-xl text-[#a31524]">{c.kumaoni}</p>
                <p className="mt-3 text-lg leading-relaxed text-[#4a3216]" style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 500 }}>{c.text}</p>
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
