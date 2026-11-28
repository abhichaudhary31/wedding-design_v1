"use client";
import { motion } from "framer-motion";

// Fresh flower bunches drawn from scratch (marigold, rose, jasmine, daisy, cosmos), with stems and leaves.
// Every bloom is its own small shape, so nothing carries a background and the bunches sit cleanly over any scene.
type Kind = "marigold" | "rose" | "jasmine" | "daisy" | "cosmos";
type Bloom = { x: number; y: number; r: number; k: Kind; rot?: number };

function Flower({ k, r, rot = 0 }: { k: Kind; r: number; rot?: number }) {
  const t = `rotate(${rot})`;
  switch (k) {
    case "marigold":
      return (<g transform={t}>{Array.from({ length: 16 }, (_, i) => (<ellipse key={i} cx="0" cy={-r * 0.62} rx={r * 0.26} ry={r * 0.46} fill={i % 2 ? "#ff9f1c" : "#ffb938"} stroke="#d97706" strokeWidth={r * 0.04} transform={`rotate(${i * 22.5})`} />))}<circle r={r * 0.34} fill="#ffcf4a" /><circle r={r * 0.15} fill="#d97706" /></g>);
    case "rose":
      return (<g transform={t}><circle r={r} fill="#d6203f" stroke="#8f1129" strokeWidth={r * 0.05} />{[0.82, 0.62, 0.42, 0.24].map((q, i) => (<path key={i} d={`M${-r * q} 0 A${r * q} ${r * q} 0 1 1 ${r * q * 0.7} ${r * q * 0.7}`} fill="none" stroke={i % 2 ? "#a3142e" : "#ee5a74"} strokeWidth={r * 0.09} strokeLinecap="round" />))}<circle r={r * 0.1} fill="#7a0e22" /></g>);
    case "jasmine":
      return (<g transform={t}>{Array.from({ length: 5 }, (_, i) => (<ellipse key={i} cx="0" cy={-r * 0.55} rx={r * 0.34} ry={r * 0.55} fill="#fffdf6" stroke="#e5dcc3" strokeWidth={r * 0.04} transform={`rotate(${i * 72})`} />))}<circle r={r * 0.2} fill="#f0c24a" /></g>);
    case "daisy":
      return (<g transform={t}>{Array.from({ length: 12 }, (_, i) => (<ellipse key={i} cx="0" cy={-r * 0.62} rx={r * 0.17} ry={r * 0.42} fill="#ffffff" stroke="#dfe3ea" strokeWidth={r * 0.03} transform={`rotate(${i * 30})`} />))}<circle r={r * 0.28} fill="#ffc83d" stroke="#d9a014" strokeWidth={r * 0.04} /></g>);
    default: // cosmos
      return (<g transform={t}>{Array.from({ length: 8 }, (_, i) => (<path key={i} d={`M0 0 C${-r * 0.3} ${-r * 0.5} ${-r * 0.32} ${-r * 0.95} 0 ${-r} C${r * 0.32} ${-r * 0.95} ${r * 0.3} ${-r * 0.5} 0 0Z`} fill={i % 2 ? "#f06ba3" : "#f78bb8"} stroke="#c2417a" strokeWidth={r * 0.03} transform={`rotate(${i * 45})`} />))}<circle r={r * 0.16} fill="#ffd84a" /></g>);
  }
}

function Leaf({ x, y, a, s }: { x: number; y: number; a: number; s: number }) {
  return (<g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M0 0 C14 -14 40 -14 62 0 C40 14 14 14 0 0Z" fill="#3f9a4a" stroke="#256b31" strokeWidth="1.4" /><path d="M2 0 H56" stroke="#256b31" strokeWidth="1.2" /></g>);
}

// each bunch: a base point (bottom of the stems), blooms and leaves, all in a 300 x 300 box
const BUNCH_A: { blooms: Bloom[]; leaves: [number, number, number, number][] } = {
  leaves: [[150, 300, -150, 1.2], [150, 300, -30, 1.3], [150, 300, -100, 1.5], [150, 300, -62, 1.4], [140, 300, -170, 1], [160, 300, -10, 1]],
  blooms: [{ x: 70, y: 150, r: 44, k: "rose", rot: 20 }, { x: 150, y: 95, r: 50, k: "marigold" }, { x: 232, y: 140, r: 42, k: "cosmos", rot: 10 }, { x: 112, y: 210, r: 36, k: "daisy" }, { x: 196, y: 214, r: 38, k: "marigold", rot: 8 }, { x: 40, y: 232, r: 28, k: "jasmine" }, { x: 262, y: 228, r: 30, k: "jasmine", rot: 30 }, { x: 156, y: 168, r: 30, k: "rose", rot: -15 }],
};
const BUNCH_B: typeof BUNCH_A = {
  leaves: [[150, 300, -120, 1.3], [150, 300, -40, 1.3], [150, 300, -85, 1.5], [150, 300, -165, 1], [150, 300, -15, 1]],
  blooms: [{ x: 150, y: 80, r: 46, k: "cosmos" }, { x: 78, y: 140, r: 40, k: "marigold", rot: 12 }, { x: 222, y: 140, r: 40, k: "rose" }, { x: 150, y: 170, r: 36, k: "jasmine" }, { x: 96, y: 224, r: 30, k: "daisy" }, { x: 210, y: 226, r: 32, k: "daisy", rot: 15 }],
};

function Bunch({ data, size, sway, delay }: { data: typeof BUNCH_A; size: string; sway: number; delay: number }) {
  return (
    <motion.svg viewBox="0 0 300 300" style={{ width: size, height: "auto", overflow: "visible", transformOrigin: "50% 100%", display: "block" }} animate={{ rotate: [-sway, sway, -sway] }} transition={{ duration: 4.8 + delay, repeat: Infinity, ease: "easeInOut", delay }} aria-hidden>
      {data.blooms.map((b, i) => (<path key={`s${i}`} d={`M150 300 Q${(150 + b.x) / 2 + (i % 2 ? 18 : -18)} ${(300 + b.y) / 2} ${b.x} ${b.y}`} stroke="#2f7a3a" strokeWidth="5" fill="none" strokeLinecap="round" />))}
      {data.leaves.map(([x, y, a, s], i) => (<Leaf key={i} x={x} y={y} a={a} s={s} />))}
      {data.blooms.map((b, i) => (
        <motion.g key={i} style={{ translateX: b.x, translateY: b.y }} animate={{ rotate: [0, i % 2 ? 6 : -6, 0], scale: [1, 1.04, 1] }} transition={{ duration: 3.4 + (i % 3) * 0.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}>
          <Flower k={b.k} r={b.r} rot={b.rot} />
        </motion.g>
      ))}
    </motion.svg>
  );
}

// Where the bunches stand on the 804 x 1634 stage (percent). Kept to the edges, clear of the house, the path and the couple.
const PLACES = [
  { data: BUNCH_A, left: -9, top: 82, size: "44%", sway: 2.2, delay: 0 },
  { data: BUNCH_B, left: 76, top: 83, size: "38%", sway: 2.6, delay: 0.7 },
  { data: BUNCH_B, left: 84, top: 62, size: "26%", sway: 2.4, delay: 0.3 },
  { data: BUNCH_A, left: -6, top: 61, size: "24%", sway: 2.8, delay: 1.1 },
];

export default function FlowerBunches() {
  return (
    <>
      {PLACES.map((p, i) => (
        <div key={i} className="pointer-events-none absolute" style={{ left: `${p.left}%`, top: `${p.top}%`, width: p.size }}>
          <Bunch data={p.data} size="100%" sway={p.sway} delay={p.delay} />
        </div>
      ))}
    </>
  );
}
