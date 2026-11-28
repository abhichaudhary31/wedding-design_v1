"use client";

// A hand-drawn, Ghibli-style backdrop: big soft clouds, misty Himalayan ridges, terraced hills and a
// traditional Kumaoni house (stone base, carved wooden windows, slate roof) dressed in marigold garlands.
// Drawn as SVG so it stays sharp, and gently alive (drifting clouds, chimney smoke, swaying grass).

function rng(seed: number) {
  return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const f = (n: number) => Math.round(n * 100) / 100;

function Cloud({ x, y, s = 1, o = 1, d = 40, delay = 0 }: { x: number; y: number; s?: number; o?: number; d?: number; delay?: number }) {
  const puffs: [number, number, number][] = [[0, 0, 27], [27, -9, 23], [-27, -5, 21], [52, 4, 18], [-52, 7, 16], [8, -22, 22], [34, -24, 14]];
  return (
    <g className="cloud-drift" style={{ animationDuration: `${Math.round(d * 0.5)}s`, animationDelay: `${delay * 0.5}s` }}>
      <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
        <ellipse cx="0" cy="17" rx="72" ry="13" fill="#b9d2e8" opacity="0.55" />
        {puffs.map(([cx, cy, r], i) => (<circle key={i} cx={cx} cy={cy} r={r} fill="url(#gh-cloud)" />))}
        <ellipse cx="0" cy="14" rx="70" ry="12" fill="url(#gh-cloud)" />
        {puffs.slice(0, 4).map(([cx, cy, r], i) => (<circle key={i} cx={cx - r * 0.25} cy={cy - r * 0.3} r={r * 0.55} fill="#fff" opacity="0.8" />))}
      </g>
    </g>
  );
}

function Pine({ x, y, s = 1, tone = 0 }: { x: number; y: number; s?: number; tone?: number }) {
  const c1 = ["#1f5a3c", "#2b6e48", "#174a33"][tone % 3], c2 = ["#2f7a52", "#3a8858", "#276844"][tone % 3];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-2.2" y="-6" width="4.4" height="14" fill="#4a3220" />
      {[[-62, 30], [-44, 25], [-27, 20], [-12, 14]].map(([yy, w], i) => (
        <g key={i}>
          <path d={`M0 ${yy - 22} L${w} ${yy + 12} L${-w} ${yy + 12}Z`} fill={c1} />
          <path d={`M0 ${yy - 22} L${w} ${yy + 12} L${w * 0.2} ${yy + 12}Z`} fill={c2} opacity="0.9" />
        </g>
      ))}
    </g>
  );
}

function Garland({ x1, x2, y, sag, n, r = 3.3 }: { x1: number; x2: number; y: number; sag: number; n: number; r?: number }) {
  const cols = ["#ff9f1c", "#ffbf47", "#ff7b00", "#ffd166"];
  const cx = (x1 + x2) / 2, cy = y + 2 * sag;
  return (
    <g>
      <path d={`M${x1} ${y} Q${cx} ${cy} ${x2} ${y}`} fill="none" stroke="#4a7c3a" strokeWidth="1.2" />
      {Array.from({ length: n }, (_, i) => {
        const t = i / (n - 1), px = (1 - t) ** 2 * x1 + 2 * (1 - t) * t * cx + t ** 2 * x2, py = (1 - t) ** 2 * y + 2 * (1 - t) * t * cy + t ** 2 * y;
        return (<g key={i}><circle cx={f(px)} cy={f(py + 1.5)} r={r} fill={cols[i % 4]} /><circle cx={f(px)} cy={f(py + 1.5)} r={r * 0.42} fill="#c2570c" opacity="0.65" /></g>);
      })}
    </g>
  );
}

const BLOOM = [
  { p: "#ff9f1c", e: "#e07a00", c: "#8a3b00", n: 9, w: 3.6 },   // marigold
  { p: "#f7a8b8", e: "#e47892", c: "#7a1f3a", n: 5, w: 6.2 },   // burans (rhododendron)
  { p: "#ffffff", e: "#e0d6c0", c: "#d9a93a", n: 6, w: 4.4 },   // jasmine / lily
  { p: "#ffc83d", e: "#e39a14", c: "#8a3b00", n: 10, w: 3.4 },  // yellow marigold
  { p: "#ff8fa3", e: "#e0607a", c: "#7a1f3a", n: 5, w: 6 },     // rose
];

// a flower on a swaying stem; (x, y) is the centre of the bloom, r is its radius
function Flower({ x, y, r, k, d = 0, bottom = 830 }: { x: number; y: number; r: number; k: number; d?: number; bottom?: number }) {
  const b = BLOOM[k % BLOOM.length];
  return (
    <g className="gh-flower" style={{ animationDelay: `${d}s`, transformOrigin: `${x}px ${bottom}px` }}>
      <path d={`M${x} ${bottom} Q${f(x - r * 0.9)} ${f((y + bottom) / 2)} ${x} ${y + r * 0.4}`} stroke="#3f8f4d" strokeWidth={f(Math.max(1.6, r * 0.2))} fill="none" strokeLinecap="round" />
      <path d={`M${x} ${f(y + (bottom - y) * 0.45)} q${f(r * 1.1)} -${f(r * 0.5)} ${f(r * 1.5)} -${f(r * 0.1)} q-${f(r * 0.6)} ${f(r * 0.7)} -${f(r * 1.5)} ${f(r * 0.1)}Z`} fill="#4fa05a" />
      <path d={`M${x} ${f(y + (bottom - y) * 0.62)} q-${f(r * 1.1)} -${f(r * 0.4)} -${f(r * 1.4)} -${f(r * 0.05)} q${f(r * 0.6)} ${f(r * 0.7)} ${f(r * 1.4)} ${f(r * 0.05)}Z`} fill="#5fb066" />
      <g transform={`translate(${x} ${y})`}>
        <circle r={f(r * 1.05)} fill="#000" opacity="0.08" cy={f(r * 0.18)} />
        {Array.from({ length: b.n }, (_, i) => (<ellipse key={i} cx="0" cy={f(-r * 0.55)} rx={f(r * (b.w / 9))} ry={f(r * 0.6)} fill={b.p} stroke={b.e} strokeWidth="0.7" transform={`rotate(${f((i * 360) / b.n)})`} />))}
        {b.n <= 6 && Array.from({ length: b.n }, (_, i) => (<ellipse key={`h${i}`} cx="0" cy={f(-r * 0.5)} rx={f(r * 0.16)} ry={f(r * 0.34)} fill="#ffffff" opacity="0.5" transform={`rotate(${f((i * 360) / b.n + 4)})`} />))}
        <circle r={f(r * 0.26)} fill={b.c} /><circle cx={f(-r * 0.07)} cy={f(-r * 0.07)} r={f(r * 0.09)} fill="#fff" opacity="0.7" />
      </g>
    </g>
  );
}

function House({ x, y, s = 1, glow = true, garlands = true }: { x: number; y: number; s?: number; glow?: boolean; garlands?: boolean }) {
  const stones: React.ReactElement[] = [];
  const r = rng(11);
  for (let row = 0; row < 3; row++) for (let c = 0; c < 9; c++) {
    stones.push(<rect key={`${row}-${c}`} x={f(-70 + c * 15.6 + (row % 2) * 7)} y={f(-39 + row * 13)} width={f(14 + r() * 2)} height="11.4" rx="3.2" fill={["#9a8062", "#a78d6c", "#8d7455", "#b09878"][Math.floor(r() * 4)]} stroke="#5b4630" strokeWidth="0.6" />);
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="3" rx="92" ry="7" fill="#2f5a2a" opacity="0.35" />
      {/* stone ground floor */}
      <rect x="-70" y="-40" width="140" height="40" fill="#8d7455" />
      {stones}
      {/* ochre plaster upper floor */}
      <rect x="-66" y="-90" width="132" height="52" fill="#e6cb9b" />
      <rect x="-66" y="-90" width="132" height="52" fill="url(#gh-wall)" />
      {[-66, 66].map((px) => (<rect key={px} x={px - 3.5} y="-90" width="7" height="52" fill="#6b4423" />))}
      <rect x="-70" y="-42" width="140" height="6" fill="#6b4423" /><rect x="-70" y="-36" width="140" height="3" fill="#4a2f17" opacity="0.5" />
      {/* carved wooden windows */}
      {[-40, 0, 40].map((wx) => (
        <g key={wx}>
          <path className={glow ? "gh-win" : undefined} d={`M${wx - 11} -52 V-72 A11 11 0 0 1 ${wx + 11} -72 V-52Z`} fill={glow ? "url(#gh-glow)" : "#7a5a3a"} stroke="#6b4423" strokeWidth="3.4" />
          <path d={`M${wx} -83 V-52 M${wx - 11} -66 H${wx + 11}`} stroke="#6b4423" strokeWidth="1.4" />
          <path d={`M${wx - 14} -86 H${wx + 14}`} stroke="#f2c75c" strokeWidth="1.4" strokeDasharray="2 2" />
        </g>
      ))}
      {/* arched door */}
      <path d="M-13 0 V-22 A13 13 0 0 1 13 -22 V0Z" fill="#7a4e2a" stroke="#4a2f17" strokeWidth="2.6" />
      <path d="M0 -34 V0 M-13 -14 H13" stroke="#4a2f17" strokeWidth="1.2" />
      <circle cx="-4" cy="-14" r="1.3" fill="#f2c75c" /><circle cx="4" cy="-14" r="1.3" fill="#f2c75c" />
      <path d="M-48 0 V-14 A8 8 0 0 1 -32 -14 V0Z" fill="#6b4423" opacity="0.85" /><path d="M32 0 V-14 A8 8 0 0 1 48 -14 V0Z" fill="#6b4423" opacity="0.85" />
      {/* balcony rail */}
      <rect x="-70" y="-50" width="140" height="2.6" fill="#7a4e26" />
      {Array.from({ length: 24 }, (_, i) => (<rect key={i} x={f(-67 + i * 5.9)} y="-48" width="1.8" height="8" fill="#7a4e26" />))}
      {/* slate roof, two tiers */}
      <path d="M-86 -88 L-54 -128 H54 L86 -88Z" fill="url(#gh-roof)" />
      {[-122, -114, -106, -98].map((ry, i) => (<path key={i} d={`M${f(-60 - (i + 1) * 6.6 + 8)} ${ry} H${f(60 + (i + 1) * 6.6 - 8)}`} stroke="#9fb3c4" strokeWidth="0.8" opacity="0.45" />))}
      {Array.from({ length: 16 }, (_, i) => (<path key={i} d={`M${f(-48 + i * 6.4)} -127 L${f(-70 + i * 9.3)} -90`} stroke="#9fb3c4" strokeWidth="0.6" opacity="0.28" />))}
      <rect x="-56" y="-132" width="112" height="6" rx="3" fill="#6b4423" />
      <path d="M-92 -86 L-86 -90 H86 L92 -86 L96 -80 H-96Z" fill="#3d4856" />
      <rect x="-96" y="-82" width="192" height="4" fill="#5b3a1c" />
      {/* chimney + smoke */}
      <rect x="30" y="-154" width="15" height="26" fill="#8d7455" /><rect x="28" y="-158" width="19" height="6" fill="#5b4630" />
      {[0, 1, 2, 3].map((i) => (<circle key={i} cx="37" cy="-164" r="6" fill="#eef4fa" className="smoke" style={{ animationDelay: `${i * 1.3}s` }} />))}
      {garlands && (<><Garland x1={-90} x2={90} y={-80} sag={9} n={26} /><Garland x1={-68} x2={68} y={-47} sag={7} n={20} r={2.8} />{[-50, -20, 10, 38, 60].map((hx, i) => (<g key={i}><line x1={hx} y1={-46} x2={hx} y2={-46 + 10 + (i % 3) * 5} stroke="#4a7c3a" strokeWidth="1" />{[0, 1, 2].slice(0, 1 + (i % 3)).map((k) => (<circle key={k} cx={hx} cy={-42 + k * 5} r="2.6" fill={["#ff9f1c", "#ffbf47", "#ff7b00"][k]} />))}</g>))}</>)}
    </g>
  );
}

function LowerValley() {
  const r = rng(33);
  const flowers = Array.from({ length: 110 }, () => ({ x: f(-150 + r() * 700), y: f(850 + r() * 650), c: ["#ffd23f", "#ffffff", "#ff9fb2", "#ffb347", "#ffffff"][Math.floor(r() * 5)], s: f(1.1 + r() * 1.9) }));
  const flags = Array.from({ length: 16 }, (_, i) => i);
  const fc = ["#d4141c", "#ffbf47", "#ffffff", "#2a9d8f", "#ff7b00", "#3a86c8"];
  return (
    <g>
      {/* the hillside carries on downhill */}
      <rect x="-150" y="810" width="700" height="710" fill="url(#gh-low)" />
      {[[880, 10], [1010, -8], [1100, 6]].map(([ty, o], i) => (
        <g key={i}>
          <path d={`M-150 ${ty} Q-20 ${ty + o} 120 ${ty - 6} T400 ${ty + 4} T550 ${ty - 4}`} fill="none" stroke="#8d7455" strokeWidth="9" opacity="0.9" />
          <path d={`M-150 ${ty - 4} Q-20 ${ty + o - 4} 120 ${ty - 10} T400 ${ty} T550 ${ty - 8}`} fill="none" stroke="#b09878" strokeWidth="3" />
          <path d={`M-150 ${ty + 6} Q-20 ${ty + o + 6} 120 ${ty} T400 ${ty + 10} T550 ${ty + 2} V${ty + 30} H-150Z`} fill="#000" opacity="0.07" />
        </g>
      ))}

      {/* the path winds down to a little wooden bridge */}
      <path d="M200 796 C160 850 235 895 205 950 S150 1030 205 1100 S216 1160 206 1200" fill="none" stroke="#c9a874" strokeWidth="38" strokeLinecap="round" />
      <path d="M200 796 C160 850 235 895 205 950 S150 1030 205 1100 S216 1160 206 1200" fill="none" stroke="#e6cf9f" strokeWidth="28" strokeLinecap="round" />
      {Array.from({ length: 18 }, (_, i) => (<ellipse key={i} cx={f(196 + Math.sin(i * 1.7) * 38 * (i % 2 ? 1 : -1) * 0.5)} cy={f(820 + i * 21)} rx="3.2" ry="2" fill="#b9996a" opacity="0.7" />))}

      {/* more huts clustered on the terraces */}
      <House x={52} y={956} s={0.95} />
      <House x={354} y={992} s={1.05} />
      <House x={-84} y={1008} s={0.8} garlands={false} />
      <House x={482} y={1040} s={0.8} garlands={false} />
      <House x={296} y={1094} s={0.62} garlands={false} />
      <House x={118} y={1118} s={0.58} garlands={false} />

      {/* prayer flags and a marigold garland strung between the huts */}
      <path d="M52 866 Q200 900 354 878" fill="none" stroke="#6b4423" strokeWidth="1.2" />
      {flags.map((i) => { const t = i / 15, x = 52 + t * 302, y = (1 - t) ** 2 * 866 + 2 * (1 - t) * t * 900 + t ** 2 * 878; return (<path key={i} className="gh-flag" style={{ animationDelay: `${(i % 5) * 0.25}s` }} d={`M${f(x)} ${f(y)} l9 0 l-4.5 12Z`} fill={fc[i % 6]} />); })}
      <Garland x1={-70} x2={110} y={1040} sag={10} n={18} r={3} />
      <Garland x1={320} x2={470} y={1070} sag={9} n={15} r={3} />

      {/* a stream with a wooden bridge */}
      <path d="M-150 1170 Q40 1140 190 1176 T550 1160 V1236 Q330 1256 200 1228 T-150 1250Z" fill="url(#gh-water)" />
      <path d="M-150 1172 Q40 1142 190 1178 T550 1162" fill="none" stroke="#ffffff" strokeWidth="2.4" opacity="0.7" />
      {[[-60, 1200], [60, 1214], [300, 1214], [420, 1200], [490, 1222]].map(([x, y], i) => (<path key={i} d={`M${x} ${y} q12 -5 24 0 M${x + 6} ${y + 8} q10 -4 20 0`} fill="none" stroke="#e8f6fb" strokeWidth="1.6" opacity="0.85" />))}
      <path d="M150 1196 Q206 1150 262 1196" fill="none" stroke="#5b3a1c" strokeWidth="9" />
      <path d="M150 1196 Q206 1150 262 1196" fill="none" stroke="#a9733a" strokeWidth="5.4" />
      {Array.from({ length: 12 }, (_, i) => { const t = i / 11, x = 150 + t * 112, y = 1196 - Math.sin(t * Math.PI) * 38; return <rect key={i} x={f(x - 2.4)} y={f(y - 7)} width="4.8" height="9" rx="1" fill="#7a4e26" />; })}
      <path d="M156 1180 Q206 1134 258 1180" fill="none" stroke="#7a4e26" strokeWidth="2" />

      {/* neighbouring mountain across the valley, with huts on its slopes */}
      <rect x="-150" y="1230" width="700" height="70" fill="url(#gh-mist)" />
      <path d="M-150 1450 L-80 1340 L-24 1384 L70 1280 L150 1364 L230 1302 L318 1398 L410 1316 L480 1380 L550 1330 V1516 H-150Z" fill="url(#gh-far)" />
      <path d="M70 1280 L50 1306 L66 1300 L76 1314 L88 1298Z M230 1302 L212 1326 L228 1320 L238 1334 L250 1318Z M410 1316 L394 1338 L408 1333 L418 1346 L430 1332Z" fill="#fff" opacity="0.95" />
      <path d="M-150 1410 Q-20 1340 120 1382 T330 1368 T550 1392 V1516 H-150Z" fill="url(#gh-mid)" />
      <path d="M-150 1440 Q10 1392 150 1428 T360 1420 T550 1436 V1516 H-150Z" fill="url(#gh-near)" />
      {Array.from({ length: 30 }, (_, i) => (<Pine key={i} x={f(-140 + i * 23.5)} y={f(1432 + Math.sin(i * 1.4) * 10)} s={0.36 + (i % 4) * 0.05} tone={i} />))}
      <House x={40} y={1448} s={0.5} garlands={false} />
      <House x={236} y={1440} s={0.55} />
      <House x={420} y={1456} s={0.5} garlands={false} />
      <Cloud x={70} y={1266} s={0.8} o={0.85} d={60} delay={-12} />
      <Cloud x={340} y={1286} s={0.7} o={0.8} d={70} delay={-36} />
      <Cloud x={430} y={1488} s={0.9} o={0.65} d={64} delay={-20} />

      {flowers.map((fl, i) => (<circle key={i} cx={fl.x} cy={fl.y} r={fl.s} fill={fl.c} opacity="0.9" />))}
      {[[-30, 880, 12, 1, 0.2], [60, 1020, 11, 0, 0.7], [330, 900, 12, 3, 0.5], [420, 1060, 12, 2, 0.1], [20, 1140, 10, 4, 0.9], [380, 1150, 11, 1, 0.3]].map(([fx, fy, fr, fk, fd], i) => (<Flower key={i} x={fx} y={fy} r={fr} k={fk} d={fd} bottom={fy + 40} />))}
    </g>
  );
}

export default function GhibliScene({ className = "", viewH = 816 }: { className?: string; viewH?: number }) {
  const tall = viewH > 816;
  const r = rng(7);
  const flowers = Array.from({ length: 120 }, () => ({ x: f(-150 + r() * 700), y: f(640 + r() * 176), c: ["#ffd23f", "#ffffff", "#ff9fb2", "#ffb347", "#ffffff"][Math.floor(r() * 5)], s: f(1.2 + r() * 2) }));
  const blades = Array.from({ length: 80 }, (_, i) => ({ x: f(-150 + i * 8.7 + r() * 4), y: f(776 + r() * 36), h: f(14 + r() * 12), d: f(r() * 4) }));
  const terraces = [[600, "#9bd172", "#7cbd5a"], [628, "#86c464", "#6aae4f"], [660, "#73b556", "#5aa046"]] as const;
  return (
    <svg viewBox={`-150 0 700 ${viewH}`} preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        <linearGradient id="gh-sky" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="816">
          <stop offset="0" stopColor="#3f9fe3" /><stop offset="0.14" stopColor="#6bbcec" /><stop offset="0.3" stopColor="#a9dcf2" /><stop offset="0.45" stopColor="#dff0f0" /><stop offset="0.6" stopColor="#f8eed2" /><stop offset="0.72" stopColor="#f6e2b8" />
        </linearGradient>
        <linearGradient id="gh-cloud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.7" stopColor="#f1f7fc" /><stop offset="1" stopColor="#cfe0f0" /></linearGradient>
        <linearGradient id="gh-far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fb0d2" /><stop offset="1" stopColor="#d6e6ee" /></linearGradient>
        <linearGradient id="gh-mid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5f95a8" /><stop offset="1" stopColor="#b9d6cf" /></linearGradient>
        <linearGradient id="gh-near" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f8a62" /><stop offset="1" stopColor="#8ec98a" /></linearGradient>
        <linearGradient id="gh-roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6b7a8b" /><stop offset="1" stopColor="#38434f" /></linearGradient>
        <linearGradient id="gh-wall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.18" /><stop offset="1" stopColor="#7a4a1a" stopOpacity="0.18" /></linearGradient>
        <linearGradient id="gh-glow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3c4" /><stop offset="1" stopColor="#ffb43a" /></linearGradient>
        <linearGradient id="gh-low" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4f9a49" /><stop offset="0.3" stopColor="#4a9650" /><stop offset="0.7" stopColor="#3f8a5a" /><stop offset="1" stopColor="#2f6b4a" /></linearGradient>
        <linearGradient id="gh-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd3ea" /><stop offset="1" stopColor="#4aa6cc" /></linearGradient>
        <linearGradient id="gh-mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity="0" /><stop offset="0.5" stopColor="#f3f9fc" stopOpacity="0.75" /><stop offset="1" stopColor="#ffffff" stopOpacity="0" /></linearGradient>
        <linearGradient id="gh-grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7cc267" /><stop offset="1" stopColor="#3f8f4d" /></linearGradient>
        <radialGradient id="gh-halo" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#fffbe8" stopOpacity="0.95" /><stop offset="0.45" stopColor="#fff0b8" stopOpacity="0.5" /><stop offset="1" stopColor="#fff0b8" stopOpacity="0" /></radialGradient>
        <filter id="gh-grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" /><feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.28  0 0 0 0 0.18  0 0 0 0.9 -0.35" /></filter>
      </defs>

      <rect x="-150" width="700" height={viewH} fill="url(#gh-sky)" />
      <circle cx="200" cy="120" r="150" fill="url(#gh-halo)" />

      {/* clouds */}
      <Cloud x={70} y={74} s={1.15} d={46} />
      <Cloud x={336} y={118} s={0.95} d={58} delay={-20} />
      <Cloud x={46} y={284} s={0.8} o={0.85} d={62} delay={-30} />
      <Cloud x={352} y={338} s={0.75} o={0.85} d={52} delay={-10} />
      <Cloud x={230} y={470} s={1.3} o={0.7} d={70} delay={-40} />
      <Cloud x={-92} y={190} s={1} d={54} delay={-15} />
      <Cloud x={486} y={236} s={1.05} d={60} delay={-25} />
      <Cloud x={-110} y={420} s={0.9} o={0.75} d={66} delay={-35} />

      <g transform="translate(0 26)">
      {/* far Himalayan ridge with snow */}
      <path d="M-150 520 L-112 492 L-76 508 L-34 470 L0 512 L34 498 L58 508 L108 452 L146 486 L178 470 L226 424 L268 470 L304 452 L340 486 L372 466 L410 490 L446 456 L488 492 L520 474 L550 490 V640 H-150Z" fill="url(#gh-far)" />
      <path d="M108 452 L96 468 L106 464 L114 474 L124 462Z M226 424 L210 446 L222 441 L230 452 L242 440Z M304 452 L294 466 L303 462 L310 470 L318 460Z" fill="#ffffff" opacity="0.95" />
      <path d="M-150 540 Q-60 520 0 540 Q60 520 120 540 T260 530 T400 540 T550 530 V640 H-150Z" fill="#cfe3ea" opacity="0.7" />

      {/* mid ridges with pine fringe */}
      <path d="M-150 540 Q-90 515 -40 548 T0 566 Q50 520 112 548 T226 536 T330 552 T400 530 T470 548 T550 530 V660 H-150Z" fill="url(#gh-mid)" />
      {Array.from({ length: 38 }, (_, i) => (<Pine key={i} x={f(-142 + i * 18.6)} y={f(556 + Math.sin(i * 1.7) * 8 - (i % 3) * 2)} s={0.26 + (i % 4) * 0.03} tone={i} />))}
      <path d="M-150 596 Q-80 574 0 596 Q70 574 150 592 T300 584 T400 594 T550 586 V680 H-150Z" fill="#cfe5d6" opacity="0.55" />

      {/* terraced hills */}
      {terraces.map(([ty, c1, c2], i) => (
        <g key={i}>
          <path d={`M-150 ${ty + 12} Q-30 ${ty - 8} 0 ${ty + 12} Q90 ${ty - 12} 200 ${ty + 4} T400 ${ty - 4} T550 ${ty + 6} V816 H-150Z`} fill={c1} />
          <path d={`M-150 ${ty + 12} Q-30 ${ty - 8} 0 ${ty + 12} Q90 ${ty - 12} 200 ${ty + 4} T400 ${ty - 4} T550 ${ty + 6}`} fill="none" stroke={c2} strokeWidth="5" />
          <path d={`M-150 ${ty + 20} Q-30 ${ty} 0 ${ty + 20} Q90 ${ty - 4} 200 ${ty + 12} T400 ${ty + 4} T550 ${ty + 14}`} fill="none" stroke="#8d7455" strokeWidth="2.6" opacity="0.65" />
        </g>
      ))}

      {/* the village */}
      <House x={-70} y={700} s={0.5} garlands={false} />
      <House x={22} y={696} s={0.5} garlands={false} />
      <House x={396} y={690} s={0.46} garlands={false} />
      <House x={480} y={696} s={0.5} garlands={false} />
      <House x={212} y={746} s={1.32} />

      {/* meadow in front */}
      <path d="M-150 742 Q-30 730 0 742 Q100 716 210 738 T400 722 T550 736 V816 H-150Z" fill="url(#gh-grass)" />
      <path d="M176 738 Q200 760 168 784 Q132 806 196 816 H252 Q214 800 236 780 Q262 758 230 738Z" fill="#d6b98a" opacity="0.92" />
      <path d="M186 744 Q206 762 180 784" fill="none" stroke="#b9996a" strokeWidth="2" opacity="0.6" />
      {flowers.map((fl, i) => (<circle key={i} cx={fl.x} cy={fl.y} r={fl.s} fill={fl.c} opacity="0.95" />))}
      {blades.map((b, i) => (<path key={i} className="gh-sway" style={{ animationDelay: `${b.d}s` }} d={`M${b.x} ${b.y + b.h} q-3 -${f(b.h * 0.55)} 2 -${b.h}`} stroke={i % 3 ? "#5fae56" : "#8fd47a"} strokeWidth="2.2" strokeLinecap="round" fill="none" />))}

      {/* big pines framing the scene */}
      <Pine x={22} y={800} s={2.4} tone={0} />
      <Pine x={62} y={808} s={1.5} tone={2} />
      <Pine x={382} y={800} s={2.2} tone={1} />
      <Pine x={-92} y={806} s={2} tone={1} />
      <Pine x={470} y={804} s={2.1} tone={2} />
      <Pine x={346} y={810} s={1.4} tone={0} />

      </g>

      {tall && <LowerValley />}

      {/* flowers in the foreground */}
      {[
        [10, 784, 15, 1, 0.0], [44, 796, 11, 0, 0.6], [72, 780, 17, 4, 1.1], [-20, 792, 13, 2, 0.3], [-58, 788, 15, 3, 0.9], [-100, 784, 16, 1, 0.5],
        [128, 800, 10, 2, 1.4], [150, 790, 13, 3, 0.2], [262, 794, 12, 4, 0.8], [292, 800, 10, 0, 1.2],
        [326, 782, 16, 3, 0.4], [356, 794, 12, 2, 1.0], [384, 778, 18, 1, 0.1], [418, 790, 14, 0, 0.7], [452, 786, 16, 4, 1.3], [498, 792, 13, 2, 0.5],
      ].map(([fx, fy, fr, fk, fd], i) => (<Flower key={i} x={fx} y={fy} r={fr} k={fk} d={fd} />))}

      {/* petals drifting across the picture */}
      {Array.from({ length: 16 }, (_, i) => {
        const px = f(-140 + ((i * 97) % 680)), dur = 11 + (i % 5) * 2.4, del = -((i * 1.7) % 12);
        return (<g key={i} transform={`translate(${px} 0)`}><ellipse className="gh-petal" style={{ animationDuration: `${dur}s`, animationDelay: `${del}s` }} cx="0" cy="-12" rx="3.6" ry="2.4" fill={["#f7a8b8", "#ffd6e0", "#ffbf47", "#ffffff"][i % 4]} opacity="0.9" /></g>);
      })}

      {/* marigold garland across the top, with hanging strands */}
      <Garland x1={-160} x2={560} y={4} sag={18} n={76} r={4.6} />
      {[-100, -40, 40, 90, 150, 200, 250, 310, 360, 440, 500].map((hx, i) => {
        const t = (hx + 160) / 720, gy = 4 + 4 * 18 * t * (1 - t) + 2;
        return (<g key={i}><line x1={hx} y1={f(gy)} x2={hx} y2={f(gy + 14 + (i % 3) * 7)} stroke="#4a7c3a" strokeWidth="1.2" />{[0, 1, 2].slice(0, 2 + (i % 2)).map((k) => (<circle key={k} cx={hx} cy={f(gy + 6 + k * 6)} r="3.4" fill={["#ff9f1c", "#ffbf47", "#ffffff"][k]} />))}</g>);
      })}

      {/* painterly paper grain over everything */}
      <rect x="-150" width="700" height={viewH} filter="url(#gh-grain)" opacity="0.5" style={{ mixBlendMode: "multiply" }} />
    </svg>
  );
}
