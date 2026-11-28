"use client";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import EventFx from "./EventFx";
import { Back, DotDefs, Man, Woman } from "./FlatFolk";

// Six original illustrations, one per function, drawn in code. Each is an SVG backdrop with Abhishek and Stuti in front.
// Every scene shares the same 566 x 640 canvas so the frames line up.
export const ART_W = 566, ART_H = 640;

const marigold = ["#ff9f1c", "#ffbf47", "#ff7b00", "#ffd166"];
function Garland({ x1, x2, y, sag, n, r = 6 }: { x1: number; x2: number; y: number; sag: number; n: number; r?: number }) {
  const cx = (x1 + x2) / 2, cy = y + 2 * sag;
  return (<g><path d={`M${x1} ${y} Q${cx} ${cy} ${x2} ${y}`} fill="none" stroke="#4a7c3a" strokeWidth="2" />
    {Array.from({ length: n }, (_, i) => { const t = i / (n - 1), px = (1 - t) ** 2 * x1 + 2 * (1 - t) * t * cx + t * t * x2, py = (1 - t) ** 2 * y + 2 * (1 - t) * t * cy + t * t * y; return <g key={i}><circle cx={px.toFixed(1)} cy={(py + 2).toFixed(1)} r={r} fill={marigold[i % 4]} /><circle cx={px.toFixed(1)} cy={(py + 2).toFixed(1)} r={r * 0.4} fill="#c2570c" opacity="0.65" /></g>; })}</g>);
}
function Lights({ x1, x2, y, sag, n }: { x1: number; x2: number; y: number; sag: number; n: number }) {
  const cx = (x1 + x2) / 2, cy = y + 2 * sag;
  return (<g><path d={`M${x1} ${y} Q${cx} ${cy} ${x2} ${y}`} fill="none" stroke="#3a2a1a" strokeWidth="1.2" />
    {Array.from({ length: n }, (_, i) => { const t = i / (n - 1), px = (1 - t) ** 2 * x1 + 2 * (1 - t) * t * cx + t * t * x2, py = (1 - t) ** 2 * y + 2 * (1 - t) * t * cy + t * t * y; return <g key={i}><circle cx={px.toFixed(1)} cy={(py + 5).toFixed(1)} r="9" fill="#ffd98a" opacity="0.3" className="twinkle" style={{ animationDelay: `${(i % 5) * 0.4}s` }} /><circle cx={px.toFixed(1)} cy={(py + 5).toFixed(1)} r="3.4" fill={i % 2 ? "#fff3c4" : "#ffd166"} className="twinkle" style={{ animationDelay: `${(i % 5) * 0.4}s` }} /></g>; })}</g>);
}
function Diya({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (<g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx="0" cy="4" rx="16" ry="4" fill="#000" opacity="0.18" /><path d="M-15 -2 Q0 14 15 -2Z" fill="#c98a2e" stroke="#7a4a10" strokeWidth="1" /><ellipse cx="0" cy="-2" rx="15" ry="3.6" fill="#e9b25a" /><path className="flame" d="M0 -5 C-5 -12 -2 -19 0 -24 C2 -19 5 -12 0 -5Z" fill="#ffb02e" style={{ transformBox: "fill-box" }} /><path d="M0 -6 C-2 -10 -1 -14 0 -17 C1 -14 2 -10 0 -6Z" fill="#fff6c8" /><circle cx="0" cy="-12" r="14" fill="#ffc860" opacity="0.28" className="lamp-flicker" /></g>);
}
function Lotus({ x, y, s = 1, c = "#f4a6c4" }: { x: number; y: number; s?: number; c?: string }) {
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>{[-60, -30, 0, 30, 60].map((r, i) => (<ellipse key={i} cx="0" cy="-12" rx="7" ry="15" fill={c} stroke="#d9729a" strokeWidth="0.8" transform={`rotate(${r})`} />))}<ellipse cx="0" cy="-9" rx="5" ry="11" fill="#ffd0e2" /></g>);
}
function Petals({ colors, n = 14 }: { colors: string[]; n?: number }) {
  return (<g>{Array.from({ length: n }, (_, i) => (<ellipse key={i} className="art-fall" style={{ animationDuration: `${9 + (i % 5) * 2}s`, animationDelay: `${-i * 1.3}s`, transformBox: "fill-box" }} cx={20 + ((i * 41) % 526)} cy="-10" rx="5" ry="3.2" fill={colors[i % colors.length]} opacity="0.9" />))}</g>);
}
function Bunting({ y = 0, a = "#d8146f", b = "#ffbf47", c = "#2a9d8f" }: { y?: number; a?: string; b?: string; c?: string }) {
  const cols = [a, b, c, "#ff7b00"];
  return (<g><path d={`M0 ${y + 6} Q283 ${y + 44} 566 ${y + 6}`} fill="none" stroke="#5a3a1a" strokeWidth="1.6" />{Array.from({ length: 13 }, (_, i) => { const t = (i + 0.5) / 13, x = t * 566, yy = y + 6 + 4 * 19 * t * (1 - t) * 1; return <path key={i} d={`M${x - 15} ${yy} L${x + 15} ${yy} L${x} ${yy + 34}Z`} fill={cols[i % 4]} stroke="#00000022" />; })}</g>);
}
function Note({ x, y, d, c = "#8a1f5a" }: { x: number; y: number; d: number; c?: string }) {
  return (<text className="art-note" style={{ animationDelay: `${d}s` }} x={x} y={y} fontSize="30" fill={c} opacity="0.9">♪</text>);
}

const Frame = ({ children, bg }: { children: ReactNode; bg: ReactNode }) => (
  <div className="relative w-full" style={{ aspectRatio: `${ART_W} / ${ART_H}`, overflow: "hidden", containerType: "inline-size" }}>
    <svg viewBox={`0 0 ${ART_W} ${ART_H}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>{bg}</svg>
    {children}
  </div>
);

// ---------- 1. Sangeet: a joyful evening of dance, the dholak, bunting and fairy lights ----------
function Sangeet() {
  return (
    <Frame bg={<>
      <defs><linearGradient id="sg-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c4ab75" /><stop offset="0.55" stopColor="#e8bf78" /><stop offset="1" stopColor="#d8a05a" /></linearGradient><radialGradient id="sg-g" cx="50%" cy="40%" r="60%"><stop offset="0" stopColor="#fff0b8" stopOpacity="0.55" /><stop offset="1" stopColor="#fff0b8" stopOpacity="0" /></radialGradient></defs>
      <rect width="566" height="640" fill="url(#sg-w)" />
      <ellipse cx="283" cy="260" rx="300" ry="260" fill="url(#sg-g)" />
      {/* arched windows with curtains */}
      {[70, 496].map((x) => (<g key={x}><path d={`M${x - 46} 330 V140 A46 46 0 0 1 ${x + 46} 140 V330Z`} fill="#3b2a52" opacity="0.55" /><path d={`M${x - 46} 330 V140 A46 46 0 0 1 ${x + 46} 140 V330Z`} fill="none" stroke="#7a4a2a" strokeWidth="6" /><path d={`M${x} 94 V330 M${x - 46} 220 H${x + 46}`} stroke="#7a4a2a" strokeWidth="3" /></g>))}
      <Bunting y={0} />
      <Lights x1={30} x2={536} y={78} sag={22} n={16} />
      <Garland x1={-10} x2={576} y={118} sag={16} n={32} r={6} />
      {/* floor with a rug */}
      <rect y="470" width="566" height="170" fill="#b8793a" />
      <path d="M0 470 H566" stroke="#8a5a2a" strokeWidth="3" />
      <path d="M40 640 L90 500 H476 L526 640Z" fill="#8a1f3a" /><path d="M40 640 L90 500 H476 L526 640Z" fill="none" stroke="#f2c75c" strokeWidth="4" />
      <path d="M70 640 L106 512 H460 L496 640Z" fill="none" stroke="#f6dca0" strokeWidth="1.5" strokeDasharray="6 5" />
      {/* the dholak drum */}
      <g transform="translate(450 535)"><ellipse cx="0" cy="40" rx="62" ry="10" fill="#000" opacity="0.2" /><path d="M-52 -26 Q0 -40 52 -26 L58 30 Q0 46 -58 30Z" fill="#a8542a" stroke="#5a2a10" strokeWidth="2.4" /><ellipse cx="-54" cy="2" rx="12" ry="30" fill="#f1ddb0" stroke="#5a2a10" strokeWidth="2.4" /><ellipse cx="55" cy="2" rx="14" ry="32" fill="#f1ddb0" stroke="#5a2a10" strokeWidth="2.4" />{Array.from({ length: 8 }, (_, i) => (<path key={i} d={`M${-44 + i * 12} -24 L${-38 + i * 12} 30`} stroke="#f6dca0" strokeWidth="1.6" />))}</g>
      <Petals colors={["#d8146f", "#ffbf47", "#ffffff"]} />
      {[[60, 300, 0], [500, 340, 1.4], [120, 220, 2.6], [440, 250, 0.8]].map(([x, y, d], i) => (<Note key={i} x={x} y={y} d={d} c={["#8a1f5a", "#7a4a10", "#2a6a5a", "#8a1f5a"][i]} />))}
          <DotDefs />
      {/* a row of women dancing arm in arm */}
      {[[52, "#c0392b", "#f4b6c2"], [152, "#2a9d8f", "#e0a030"], [252, "#8e44ad", "#8bc34a"], [352, "#d68910", "#2e86c1"], [452, "#1e8449", "#f1c40f"]].map(([x, sk, bl], i) => (<Woman key={i} x={x as number} y={470} s={0.6} arms="out" skirt={sk as string} blouse={bl as string} shawl={i % 2 ? "red" : "dots"} />))}
      <Man x={318} y={606} s={0.8} arms="hold" kurta="#3a86c8" pants="#f4efe2" cap="#6b4a2a" capBand="#3a2a1a" />
      {[[84, 636, "#c0392b", "#27ae60"], [190, 644, "#7d3c98", "#f39c12"]].map(([x, y, sk, bl], i) => (<Woman key={`s${i}`} x={x as number} y={y as number} s={0.72} pose="sit" arms="clap" skirt={sk as string} blouse={bl as string} />))}
    </>}>{null}</Frame>
  );
}

// ---------- 2. Mehndi: henna, a flower swing under a tree at golden hour ----------
function Mehndi() {
  return (
    <Frame bg={<>
      <defs><linearGradient id="mh-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f5c468" /><stop offset="0.5" stopColor="#f6a456" /><stop offset="1" stopColor="#e9884a" /></linearGradient></defs>
      <rect width="566" height="640" fill="url(#mh-s)" />
      <circle cx="400" cy="330" r="150" fill="#fff0b0" opacity="0.4" /><circle cx="400" cy="330" r="80" fill="#fff6c8" opacity="0.55" />
      <path d="M0 400 Q140 370 280 392 T566 380 V640 H0Z" fill="#8a6a2a" opacity="0.5" />
      {/* tree and leaves on the left */}
      <path d="M-10 640 C20 480 10 300 30 120 C60 60 120 30 220 28 L220 70 C150 78 100 100 80 170 C70 300 90 480 70 640Z" fill="#5a3a1a" />
      {Array.from({ length: 46 }, (_, i) => (<ellipse key={i} cx={(i * 53) % 330} cy={10 + ((i * 29) % 190)} rx="22" ry="11" fill={["#6fbf4a", "#4fa63a", "#8fd45a", "#3f8f3a"][i % 4]} opacity="0.95" transform={`rotate(${(i * 37) % 180} ${(i * 53) % 330} ${10 + ((i * 29) % 190)})`} />))}
      {/* swing */}
      {[170, 400].map((x) => (<g key={x}><path d={`M${x} 60 V420`} stroke="#5a8a3a" strokeWidth="5" />{Array.from({ length: 16 }, (_, i) => (<circle key={i} cx={x + (i % 2 ? 3 : -3)} cy={80 + i * 22} r="6" fill={["#e24a8a", "#ff9f1c", "#f4a6c4", "#ffbf47"][i % 4]} />))}</g>))}
      <rect x="130" y="418" width="310" height="22" rx="8" fill="#6b4a2a" /><rect x="130" y="418" width="310" height="8" rx="4" fill="#a8743a" />
      <Petals colors={["#e24a8a", "#ffbf47", "#f4a6c4", "#ffffff"]} />
      {/* henna cones and a bowl */}
      <g transform="translate(60 590)"><ellipse cx="0" cy="12" rx="30" ry="8" fill="#000" opacity="0.2" /><path d="M-26 0 Q0 22 26 0 L20 -12 Q0 -4 -20 -12Z" fill="#8a5a2a" /><ellipse cx="0" cy="-12" rx="20" ry="5" fill="#4a2a10" /></g>
      <g transform="translate(500 596) rotate(-18)"><path d="M0 0 L26 -46 L36 -40Z" fill="#c2824a" stroke="#6a3a10" strokeWidth="1.6" /><path d="M0 0 L8 -4 L4 -10Z" fill="#4a2a10" /></g>
          <DotDefs />
      <Woman x={222} y={418} s={0.86} pose="sit" arms="rest" skirt="#b83a9a" blouse="#4a90c2" shawl="none" mehndi />
      <Man x={356} y={418} s={0.86} pose="sit" arms="down" kurta="#4a6a2a" pants="#f1efc0" cap="#4a3a2a" capBand="#2a1a0a" />
    </>}>{null}</Frame>
  );
}

// ---------- 3. Haldi: marigold backdrop, golden turmeric, flying petals ----------
function Haldi() {
  return (
    <Frame bg={<>
      <defs><linearGradient id="hl-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#be8a51" /><stop offset="0.5" stopColor="#d89a48" /><stop offset="1" stopColor="#c07a3a" /></linearGradient></defs>
      <rect width="566" height="640" fill="url(#hl-w)" />
      <path d="M60 640 V210 A223 190 0 0 1 506 210 V640Z" fill="#e8b24a" opacity="0.55" /><path d="M60 640 V210 A223 190 0 0 1 506 210 V640Z" fill="none" stroke="#7a4a1a" strokeWidth="5" />
      {[40, 120, 200, 283, 366, 446, 526].map((x, i) => (<g key={x}><path d={`M${x} 0 V${130 + (i % 3) * 36}`} stroke="#4a7c3a" strokeWidth="3" />{Array.from({ length: 6 + (i % 3) * 2 }, (_, k) => (<circle key={k} cx={x} cy={14 + k * 22} r="9" fill={["#ff9f1c", "#ffbf47", "#ffd166", "#fff3c4"][(k + i) % 4]} />))}<Lotus x={x} y={150 + (i % 3) * 36} s={0.9} /></g>))}
      <rect y="500" width="566" height="140" fill="#9a6a30" /><path d="M0 500 H566" stroke="#6a4218" strokeWidth="3" />
      {/* two brass bowls of turmeric */}
      {[170, 400].map((x) => (<g key={x} transform={`translate(${x} 560)`}><ellipse cx="0" cy="36" rx="64" ry="9" fill="#000" opacity="0.2" /><path d="M-60 0 Q0 60 60 0Z" fill="#d9a93a" stroke="#8a5a12" strokeWidth="2.4" /><ellipse cx="0" cy="0" rx="60" ry="12" fill="#f2c75c" stroke="#8a5a12" strokeWidth="2" /><ellipse cx="0" cy="-1" rx="48" ry="8" fill="#f6b800" /><circle cx="-14" cy="-8" r="3" fill="#ffd84a" /><circle cx="12" cy="-6" r="2.4" fill="#ffd84a" /></g>))}
      <Petals colors={["#ffbf47", "#ff9f1c", "#fff3c4", "#f6b800"]} n={20} />
          <DotDefs />
      <Woman x={176} y={560} s={0.88} pose="sit" arms="rest" skirt="#d9b012" blouse="#2e7d32" shawl="none" />
      <Man x={392} y={560} s={0.9} pose="sit" arms="rest" kurta="#f0c230" pants="#f8f4e6" cap="#fff3c4" capBand="#d9a93a" />
      <path d="M112 280 Q283 380 456 280 L456 316 Q283 416 112 316Z" fill="url(#ff-dots)" stroke="#00000030" strokeWidth="2" />
      <Woman x={66} y={508} s={0.86} arms="up" skirt="#e0a020" blouse="#c2398a" shawl="none" />
      <Woman x={500} y={508} s={0.86} arms="up" skirt="#e0a020" blouse="#c2398a" shawl="none" flip />
    </>}>{null}</Frame>
  );
}

// ---------- 4. Ganesh Puja: a flower-decked altar, lamps, a conch and Ganesh ji on a lotus ----------
function GaneshJi() {
  return (
    <g transform="translate(283 330)">
      <ellipse cx="0" cy="118" rx="120" ry="16" fill="#e68ab0" opacity="0.8" />{[-70, -45, -22, 0, 22, 45, 70].map((r, i) => (<ellipse key={i} cx="0" cy="104" rx="20" ry="50" fill={i % 2 ? "#f4a6c4" : "#f9bfd6"} stroke="#d9729a" strokeWidth="1" transform={`rotate(${r} 0 112)`} />))}
      <path d="M-62 108 Q-70 40 -34 10 H34 Q70 40 62 108Z" fill="#e2a65a" stroke="#8a5a1a" strokeWidth="2.4" />
      <path d="M-30 20 Q0 40 30 20" fill="none" stroke="#fff3c4" strokeWidth="3" />
      <ellipse cx="-56" cy="-20" rx="34" ry="42" fill="#efb36a" stroke="#8a5a1a" strokeWidth="2.4" transform="rotate(-14 -56 -20)" /><ellipse cx="56" cy="-20" rx="34" ry="42" fill="#efb36a" stroke="#8a5a1a" strokeWidth="2.4" transform="rotate(14 56 -20)" />
      <ellipse cx="0" cy="-22" rx="40" ry="46" fill="#f0b66c" stroke="#8a5a1a" strokeWidth="2.4" />
      <path d="M-32 -52 Q0 -100 32 -52 Z" fill="#f2c75c" stroke="#8a5a12" strokeWidth="2.4" /><circle cx="0" cy="-76" r="5" fill="#d4141c" />
      <path d="M-14 -30 Q-8 -24 -2 -30 M6 -30 Q12 -24 18 -30" stroke="#3a1a0a" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <path d="M2 -20 C6 10 6 28 -4 40 C-12 50 -26 44 -20 32" fill="none" stroke="#efa95e" strokeWidth="14" strokeLinecap="round" /><path d="M2 -20 C6 10 6 28 -4 40 C-12 50 -26 44 -20 32" fill="none" stroke="#f3bd7c" strokeWidth="9" strokeLinecap="round" />
      <path d="M-26 6 Q-34 22 -28 30" stroke="#fffaf0" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M-44 60 Q-100 40 -96 0" fill="none" stroke="#efb36a" strokeWidth="14" strokeLinecap="round" /><path d="M44 60 Q100 40 96 0" fill="none" stroke="#efb36a" strokeWidth="14" strokeLinecap="round" />
      <circle cx="-96" cy="-6" r="9" fill="#e87aa6" /><path d="M96 -8 l-6 10 h12Z" fill="#8a5a1a" />
    </g>
  );
}
function Puja() {
  return (
    <Frame bg={<>
      <defs><linearGradient id="gp-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f8dd94" /><stop offset="0.35" stopColor="#f4d27a" /><stop offset="1" stopColor="#d8a858" /></linearGradient><radialGradient id="gp-h" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#fffbe0" stopOpacity="0.85" /><stop offset="1" stopColor="#fffbe0" stopOpacity="0" /></radialGradient></defs>
      <rect width="566" height="640" fill="url(#gp-w)" />
      {/* curtains */}
      {[0, 1].map((s) => (<path key={s} d={s ? "M566 0 H470 Q500 200 480 360 H566Z" : "M0 0 H96 Q66 200 86 360 H0Z"} fill="#8a1f2a" opacity="0.92" />))}
      <rect x="86" y="190" width="394" height="310" rx="6" fill="#7a1a26" /><rect x="86" y="190" width="394" height="310" rx="6" fill="none" stroke="#f6e9d0" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
      {[120, 170, 220, 270, 316, 366, 416, 446].map((x, i) => (<rect key={x} x={x - 7} y="200" width="14" height={110 + (i % 3) * 30} fill={i % 2 ? "#f6e9d0" : "#d4141c"} opacity="0.9" />))}
      <circle cx="283" cy="350" r="190" fill="url(#gp-h)" />
      <GaneshJi />
      {/* brass lamps either side */}
      {[132, 434].map((x) => (<g key={x}><rect x={x - 6} y="380" width="12" height="100" fill="#d9a93a" /><ellipse cx={x} cy="482" rx="26" ry="7" fill="#b8862b" /><path d={`M${x - 20} 380 Q${x} 396 ${x + 20} 380Z`} fill="#e9b25a" /><path className="flame" d="M0 0 C-5 -10 -2 -18 0 -26 C2 -18 5 -10 0 0Z" transform={`translate(${x} 378)`} fill="#ffb02e" /><circle cx={x} cy="362" r="22" fill="#ffc860" opacity="0.3" className="lamp-flicker" /></g>))}
      {/* the altar and the puja thali */}
      <rect x="150" y="470" width="266" height="42" fill="#a8182a" /><rect y="512" width="566" height="128" fill="#6f7a3a" />
      <ellipse cx="283" cy="578" rx="150" ry="34" fill="#c89a40" stroke="#8a5a12" strokeWidth="3" />
      <Diya x={230} y={572} s={1.1} /><Diya x={340} y={576} s={1.1} /><Lotus x={283} y={586} s={0.9} />
      {[[180, 590], [390, 592]].map(([x, y], i) => (<ellipse key={i} cx={x} cy={y} rx="12" ry="9" fill={["#ffe9a0", "#9ad06a"][i]} stroke="#6a8a30" strokeWidth="1.2" />))}
      <Petals colors={["#f4a6c4", "#ffbf47", "#ffffff"]} n={10} />
          <DotDefs />
      <Back x={70} y={672} s={0.62} who="woman" />
      <Back x={500} y={680} s={0.62} who="man" />
    </>}>{null}</Frame>
  );
}

// ---------- 5. Suwal Pathai: Kumaoni house, the slate roof, a thali of auspicious dough and lamps ----------
function Suwal() {
  return (
    <Frame bg={<>
      <defs><linearGradient id="sw-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbfbfb" /><stop offset="0.45" stopColor="#dce9f0" /><stop offset="1" stopColor="#c0d4dd" /></linearGradient></defs>
      <rect width="566" height="640" fill="url(#sw-s)" />
      <path d="M-20 340 L240 120 L586 190 V420 H-20Z" fill="#f4f1ea" /><path d="M-20 340 L240 120 L586 190" fill="none" stroke="#7a5a3a" strokeWidth="6" />
      {/* slate roof with tiles */}
      <path d="M-30 150 L300 40 L600 120 L600 210 L300 130 L-30 240Z" fill="#6b7a8b" stroke="#38434f" strokeWidth="3" />
      {Array.from({ length: 9 }, (_, i) => (<path key={i} d={`M${-30 + i * 70} ${236 - i * 12} L${300 + i * 32} ${126 - i * 1}`} stroke="#9fb3c4" strokeWidth="1.6" opacity="0.45" />))}
      {Array.from({ length: 5 }, (_, i) => (<path key={i} d={`M-30 ${150 + i * 22} L600 ${120 + i * 18}`} stroke="#9fb3c4" strokeWidth="1.6" opacity="0.4" />))}
      <path d="M-30 240 L300 130 L600 210" fill="none" stroke="#e2a63a" strokeWidth="9" /><path d="M-30 244 L300 134 L600 214" fill="none" stroke="#7a5a3a" strokeWidth="3" />
      {/* carved window and door */}
      <path d="M70 420 V300 A40 40 0 0 1 150 300 V420Z" fill="#7a4e2a" stroke="#4a2f17" strokeWidth="5" /><path d="M110 270 V420 M70 340 H150" stroke="#4a2f17" strokeWidth="2.4" />
      <path d="M420 330 V280 A36 36 0 0 1 492 280 V330Z" fill="#fff3c4" stroke="#6b4423" strokeWidth="5" /><path d="M456 244 V330" stroke="#6b4423" strokeWidth="2.4" />
      <Garland x1={30} x2={540} y={262} sag={26} n={26} r={6} />
      {/* courtyard */}
      <rect y="420" width="566" height="220" fill="#c9a26a" /><path d="M0 420 H566" stroke="#8a6a3a" strokeWidth="3" />
      <path d="M0 500 H566 M0 570 H566" stroke="#a8844c" strokeWidth="2" opacity="0.5" />
      {/* the thali with suwal (auspicious dough pieces) and a rolling pin */}
      <g transform="translate(283 566)"><ellipse cx="0" cy="22" rx="150" ry="14" fill="#000" opacity="0.18" /><ellipse cx="0" cy="0" rx="146" ry="34" fill="#c9922e" stroke="#7a5212" strokeWidth="3" /><ellipse cx="0" cy="-4" rx="124" ry="26" fill="#f6e2a8" />
        {[[-80, -6], [-40, 4], [0, -8], [42, 4], [84, -4], [-60, -16], [20, -18], [64, -14]].map(([x, y], i) => (<g key={i}><ellipse cx={x} cy={y} rx="17" ry="9" fill={["#f3c46a", "#e8a84a", "#f6d98a", "#d9923a"][i % 4]} stroke="#9a6a1a" strokeWidth="1.2" /><path d={`M${x - 8} ${y} q8 -5 16 0`} stroke="#9a6a1a" strokeWidth="1.2" fill="none" /></g>))}</g>
      <rect x="64" y="560" width="120" height="14" rx="7" fill="#8a5a2a" transform="rotate(-8 124 567)" /><rect x="52" y="560" width="18" height="16" rx="6" fill="#6a4218" transform="rotate(-8 124 567)" />
      <Diya x={470} y={590} s={1.2} /><Diya x={510} y={604} s={0.9} />
      {[0, 1, 2].map((i) => (<path key={`b${i}`} className="bird-fly" style={{ animationDuration: `${18 + i * 5}s`, animationDelay: `${-i * 6}s`, transformBox: "fill-box" }} d={`M${40 + i * 60} ${60 + i * 26} q9 -9 18 0 q9 -9 18 0`} fill="none" stroke="#3a4656" strokeWidth="2.4" strokeLinecap="round" />))}
      {[0, 1, 2].map((i) => (<circle key={`st${i}`} className="smoke" style={{ animationDelay: `${i * 1.6}s`, animationDuration: "5s" }} cx={260 + i * 22} cy={540} r="12" fill="#ffffff" opacity="0.5" />))}
      <Petals colors={["#d4141c", "#ffbf47", "#ffffff"]} n={10} />
          <DotDefs />
      <Woman x={283} y={530} s={0.76} pose="sit" arms="hold" skirt="#3fb5b0" blouse="#f0b27a" />
      <Woman x={96} y={612} s={0.82} pose="sit" arms="hold" skirt="#2e7d32" blouse="#8a1f2a" flip />
      <Woman x={470} y={614} s={0.82} pose="sit" arms="hold" skirt="#7a1f3a" blouse="#e0a030" />
    </>}>{null}</Frame>
  );
}

// ---------- 6. The Wedding: a flower mandap, bells, the sacred fire, the couple ----------
function Wedding() {
  return (
    <Frame bg={<>
      <defs><linearGradient id="wd-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ede9c3" /><stop offset="0.3" stopColor="#c8ecf0" /><stop offset="1" stopColor="#b2dcea" /></linearGradient></defs>
      <rect width="566" height="640" fill="url(#wd-s)" />
      <path d="M0 440 Q140 400 283 430 T566 420 V640 H0Z" fill="#9fd070" /><path d="M0 500 Q200 470 566 500 V640 H0Z" fill="#7fbf5a" />
      {/* the mandap: pillars, canopy, drapes */}
      {[120, 446].map((x) => (<g key={x}><rect x={x - 22} y="150" width="44" height="320" fill="#f2dfb0" stroke="#7a5a2a" strokeWidth="3" /><rect x={x - 34} y="140" width="68" height="20" fill="#e6c880" stroke="#7a5a2a" strokeWidth="3" /><rect x={x - 34} y="460" width="68" height="22" fill="#e6c880" stroke="#7a5a2a" strokeWidth="3" />{[0, 1, 2, 3].map((k) => (<path key={k} d={`M${x - 16 + k * 10} 166 V452`} stroke="#c9a86a" strokeWidth="2" />))}</g>))}
      <rect x="70" y="86" width="426" height="50" fill="#f2dfb0" stroke="#7a5a2a" strokeWidth="3" />
      <path d="M142 136 Q283 250 424 136" fill="#d9bf8a" stroke="#7a5a2a" strokeWidth="3" opacity="0.95" />
      <Garland x1={70} x2={496} y={102} sag={8} n={26} r={7} />
      {[[100, 0], [446, 0]].map(([x]) => (<g key={x}><path d={`M${x} 30 V90`} stroke="#d9a93a" strokeWidth="2.4" /><path d={`M${x - 20} 90 Q${x} 56 ${x + 20} 90Z`} fill="#e2a63a" stroke="#8a5a12" strokeWidth="2" /><circle cx={x} cy="94" r="4" fill="#8a5a12" /></g>))}
      {[40, 90, 200, 283, 366, 480, 526].map((x, i) => (<g key={x}><path d={`M${x} 0 V${28 + (i % 3) * 16}`} stroke="#4a7c3a" strokeWidth="2" />{Array.from({ length: 2 + (i % 3) }, (_, k) => (<circle key={k} cx={x} cy={8 + k * 14} r="6" fill={marigold[(k + i) % 4]} />))}</g>))}
      {/* the sacred fire and the mandap floor */}
      <path d="M96 600 L136 500 H430 L470 600Z" fill="#a8182a" /><path d="M96 600 L136 500 H430 L470 600Z" fill="none" stroke="#f2c75c" strokeWidth="4" />
      <g transform="translate(283 520)"><rect x="-32" y="0" width="64" height="26" fill="#8a4a2a" stroke="#4a2a10" strokeWidth="2.4" /><path className="flame" d="M-14 0 C-24 -22 -8 -36 0 -54 C8 -36 24 -22 14 0Z" fill="#ff8a1c" style={{ transformBox: "fill-box" }} /><path d="M-7 0 C-12 -12 -3 -20 0 -30 C3 -20 12 -12 7 0Z" fill="#ffe08a" /><circle cx="0" cy="-22" r="38" fill="#ffc860" opacity="0.28" className="lamp-flicker" /></g>
      <Petals colors={["#f4a6c4", "#ff9f1c", "#ffffff", "#d4141c"]} n={16} />
          <DotDefs />
      <Man x={206} y={566} s={0.82} arms="hold" kurta="#f4e8c8" pants="#f8f2e0" cap="#f2c75c" capBand="#c2181f" />
      <Woman x={360} y={566} s={0.8} arms="hold" skirt="#c0152a" blouse="#e0a030" shawl="red" bangles="#f2c75c" />
    </>}>{null}</Frame>
  );
}

const SCENES: Record<string, () => ReactNode> = { sangeet: Sangeet, suwal: Suwal, wedding: Wedding };
// pictures supplied for these three functions
const PICS: Record<string, { src: string; ratio: string }> = {
  sangeet: { src: "/intro/events/sangeet.webp", ratio: "768 / 1100" },
  mehndi: { src: "/intro/events/mehndi.webp", ratio: "692 / 1027" },
  haldi: { src: "/intro/events/haldi.webp", ratio: "768 / 1085" },
  ganesh: { src: "/intro/events/ganesh-puja.webp", ratio: "896 / 1200" },
  suwal: { src: "/intro/events/suwal.webp", ratio: "768 / 1119" },
  wedding: { src: "/intro/events/wedding.webp", ratio: "848 / 1264" },
};
export default function EventArt({ id }: { id: string }) {
  const pic = PICS[id];
  if (pic) {
    return (
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: pic.ratio }}>
        {/* the picture drifts and breathes, like a slow camera move */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={pic.src} alt="" draggable={false} className="kenburns absolute inset-0 h-full w-full" style={{ animationDuration: `${16 + (id.length % 4) * 3}s` }} />
        <EventFx id={id} />
      </div>
    );
  }
  const S = SCENES[id];
  return S ? <S /> : null;
}
