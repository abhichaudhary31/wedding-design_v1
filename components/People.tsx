"use client";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const SKIN_F = "#eebd96";
const SKIN_M = "#dba47b";
const GOLD = "#f2c75c";
const GOLD_D = "#b8862b";
const INK = "#2e1a12";   // soft outline colour, like the painted artwork

export type Mood = "smile" | "smirk" | "laugh" | "wink" | "shock";

// ---------- shared pieces ----------
function Limb({ d, w, color }: { d: string; w: number; color: string }) {
  return (
    <>
      <path d={d} stroke={INK} strokeWidth={w + 2.6} fill="none" strokeLinecap="round" />
      <path d={d} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" />
    </>
  );
}

function Hand({ x, y, skin, s = 1, mehendi = false }: { x: number; y: number; skin: string; s?: number; mehendi?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-7.5 -9 C-9 2 -8 12 -3 15 C1 17 6 15 8 10 C10 4 9 -5 7 -9 Z" fill={skin} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M-3 4 L-3 13 M1 3 L1 15 M5 4 L5 13" stroke="#00000030" strokeWidth="1" strokeLinecap="round" />
      <path d="M-9 -4 C-13 -1 -12 6 -8 7" fill={skin} stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
      {mehendi && <g fill="#8a3b1a" opacity="0.65"><circle cx="0" cy="-2" r="1.3" /><circle cx="-3.4" cy="1" r="0.9" /><circle cx="3.4" cy="1" r="0.9" /><circle cx="0" cy="4.5" r="0.9" /></g>}
    </g>
  );
}

function Face({ skin, shade, blush = true, look = 0, mood = "smile", lip = "#c1121f", male = false }: { skin: string; shade: string; blush?: boolean; look?: number; mood?: Mood; lip?: string; male?: boolean }) {
  const wink = mood === "wink";
  const shock = mood === "shock";
  const eye = (cx: number, open: boolean) => open ? (
    <g>
      <path d={`M${cx - 6.5} 71 Q${cx} ${shock ? 62 : 65.5} ${cx + 6.5} 71 Q${cx} ${shock ? 79 : 76} ${cx - 6.5} 71Z`} fill="#fffaf2" stroke={INK} strokeWidth="1.1" />
      <circle cx={cx + look * 1.6} cy="71" r={shock ? 3.4 : 3.1} fill="#4a2a14" />
      <circle cx={cx + look * 1.6} cy="71" r="1.5" fill="#150b06" />
      <circle cx={cx + look * 1.6 + 1.1} cy="69.9" r="0.9" fill="#fff" />
      <path d={`M${cx - 7} 70.6 Q${cx} ${shock ? 60 : 63.6} ${cx + 7} 70.6`} stroke={INK} strokeWidth={male ? 1.8 : 2.2} fill="none" strokeLinecap="round" />
    </g>
  ) : (
    <path d={`M${cx - 6.5} 71 Q${cx} 76 ${cx + 6.5} 71`} stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
  );
  return (
    <>
      {/* ears */}
      <ellipse cx="75.5" cy="73" rx="4.2" ry="7.4" fill={skin} stroke={INK} strokeWidth="1.2" />
      <ellipse cx="124.5" cy="73" rx="4.2" ry="7.4" fill={skin} stroke={INK} strokeWidth="1.2" />
      {/* face */}
      <path d="M77 62 C77 42 88 35 100 35 C112 35 123 42 123 62 C123 84 114 101 100 105 C86 101 77 84 77 62Z" fill={skin} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M77 70 C79 90 90 102 100 105 C108 103 114 98 118 91 C108 100 90 98 80 82Z" fill={shade} opacity="0.45" />
      {blush && (<><circle cx="86" cy="86" r="6.4" fill="#f07a7a" opacity="0.3" /><circle cx="114" cy="86" r="6.4" fill="#f07a7a" opacity="0.3" /></>)}
      {/* brows */}
      <path d={shock ? "M82 58 Q89 52.5 96 57.5 M104 57.5 Q111 52.5 118 58" : male ? "M81 63 Q89 58 97 62 M103 62 Q111 58 119 63" : "M82 63 Q89 59 96.5 62 M103.5 62 Q111 59 118 63"} stroke={INK} strokeWidth={male ? 2.8 : 2} fill="none" strokeLinecap="round" />
      {/* eyes */}
      {eye(89, true)}
      {eye(111, !wink)}
      {/* nose */}
      <path d="M100 72 Q97.5 82 98.5 84.5 Q100 86 101.5 84.5 Q102.5 82 100 72" fill="none" stroke="#00000028" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="97.3" cy="85" rx="1.1" ry="0.8" fill="#00000030" /><ellipse cx="102.7" cy="85" rx="1.1" ry="0.8" fill="#00000030" />
      {/* mouth */}
      {mood === "laugh" ? (
        <g>
          <path d="M90 92 Q100 93.5 110 92 Q108 105 100 105 Q92 105 90 92Z" fill="#6b1020" stroke={INK} strokeWidth="1" />
          <path d="M92 92.6 Q100 94 108 92.6 L107 96 Q100 97.4 93 96Z" fill="#fffaf2" />
          <path d="M94 102 Q100 98 106 102 Q100 105 94 102Z" fill="#e26a78" />
        </g>
      ) : shock ? (
        <ellipse cx="100" cy="97" rx="3.8" ry="5" fill="#6b1020" stroke={INK} strokeWidth="1" />
      ) : mood === "smirk" || wink ? (
        <path d="M93 95 Q101 99.5 109.5 91.5 Q101 97.5 93 95Z" fill={male ? "#8a3a2a" : lip} stroke={INK} strokeWidth="1" strokeLinejoin="round" />
      ) : (
        <path d="M92 92 Q96 90 100 91.4 Q104 90 108 92 Q100 100 92 92Z" fill={male ? "#9a4a36" : lip} stroke={INK} strokeWidth="1" strokeLinejoin="round" />
      )}
    </>
  );
}

// ---------- Stuti: bride in a Kumaoni pichora and nath ----------
export type ArmL = "down" | "up" | "point" | "wag";

export function Stuti({ walking = false, hands = "hold", armL = "down", mood = "smile", look = 0 }: { walking?: boolean; hands?: "hold" | "free"; armL?: ArmL; mood?: Mood; look?: number }) {
  const pichora = "url(#st-pich)";
  return (
    <svg viewBox="0 0 200 420" style={{ overflow: "visible" }} className={`h-full w-auto${walking ? " walk" : ""}`} aria-label="Stuti in Kumaoni bridal dress">
      <defs>
        <pattern id="st-pich" width="14" height="14" patternUnits="userSpaceOnUse">
          <rect width="14" height="14" fill="#f9b420" />
          <rect width="14" height="14" fill="#ff8f00" opacity="0.18" />
          <circle cx="7" cy="7" r="3" fill="#d4141c" />
          <circle cx="7" cy="7" r="1.1" fill="#ffd9a0" />
          <circle cx="0" cy="0" r="1.2" fill="#fff3c4" /><circle cx="14" cy="14" r="1.2" fill="#fff3c4" /><circle cx="14" cy="0" r="1.2" fill="#fff3c4" /><circle cx="0" cy="14" r="1.2" fill="#fff3c4" />
        </pattern>
        <linearGradient id="st-skirt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c3141f" /><stop offset="0.6" stopColor="#9a0c18" /><stop offset="1" stopColor="#6e0912" /></linearGradient>
        <linearGradient id="st-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff3c4" /><stop offset="0.5" stopColor="#f2c75c" /><stop offset="1" stopColor="#b8862b" /></linearGradient>
        <linearGradient id="st-blouse" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e0242b" /><stop offset="1" stopColor="#a30f1b" /></linearGradient>
        <radialGradient id="st-hair" cx="40%" cy="30%" r="80%"><stop offset="0" stopColor="#3a2520" /><stop offset="1" stopColor="#120808" /></radialGradient>
      </defs>

      {/* back of the pichora, hanging behind her */}
      <path d="M50 98 C30 44 170 44 150 98 L164 270 Q100 292 36 270Z" fill={pichora} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M36 270 Q100 292 164 270" fill="none" stroke="#d4141c" strokeWidth="5" />
      <path d="M36 270 Q100 292 164 270" fill="none" stroke="url(#st-gold)" strokeWidth="1.6" strokeDasharray="3 3" transform="translate(0 -4)" />

      {/* ghagra */}
      <g className="skirt">
        <path d="M64 158 L136 158 C150 250 170 340 188 408 Q100 430 12 408 C30 340 50 250 64 158Z" fill="url(#st-skirt)" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
        {[-52, -34, -17, 0, 17, 34, 52].map((o, i) => (<path key={i} d={`M${100 + o * 0.22} 166 Q${100 + o * 1.1} 300 ${100 + o * 1.75} 414`} stroke="#00000030" strokeWidth="1.4" fill="none" />))}
        {[-40, -8, 26, 56].map((o, i) => (<path key={i} d={`M${100 + o * 0.25} 170 Q${100 + o * 1.2} 300 ${100 + o * 1.9} 414`} stroke="#ffffff1c" strokeWidth="2" fill="none" />))}
        {/* zari bands + motifs */}
        <path d="M24 372 Q100 392 176 372 L180 392 Q100 412 20 392Z" fill="url(#st-gold)" opacity="0.95" />
        <path d="M24 372 Q100 392 176 372" fill="none" stroke={INK} strokeWidth="0.9" /><path d="M20 392 Q100 412 180 392" fill="none" stroke={INK} strokeWidth="0.9" />
        {Array.from({ length: 10 }).map((_, i) => (<path key={i} d={`M${30 + i * 15.2} ${383 + Math.sin(i / 1.6) * 6} l3 -4 l3 4 l-3 4z`} fill="#8a1212" />))}
        <path d="M32 330 Q100 346 168 330" fill="none" stroke="url(#st-gold)" strokeWidth="3.4" />
        {Array.from({ length: 8 }).map((_, i) => (<circle key={i} cx={46 + i * 15.4} cy={301 + Math.sin(i * 1.3) * 3 + (i % 2) * 7} r="2.6" fill={GOLD} opacity="0.9" />))}
        {Array.from({ length: 6 }).map((_, i) => (<path key={i} d={`M${64 + i * 14.4} ${252 + (i % 2) * 8} l3 -4.4 l3 4.4 l-3 4.4z`} fill={GOLD} opacity="0.8" />))}
        <path d="M63 158 L137 158 L138 168 L62 168Z" fill="url(#st-gold)" stroke={INK} strokeWidth="1" />
      </g>

      {/* juttis */}
      <g className="footL"><path d="M66 413 Q80 404 96 413 L96 419 L68 419Z" fill="url(#st-gold)" stroke={INK} strokeWidth="1.1" /></g>
      <g className="footR"><path d="M104 413 Q120 404 134 413 L132 419 L104 419Z" fill="url(#st-gold)" stroke={INK} strokeWidth="1.1" /></g>

      {/* blouse */}
      <path d="M68 114 Q100 130 132 114 L137 160 Q100 168 63 160Z" fill="url(#st-blouse)" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M68 114 Q100 130 132 114" fill="none" stroke="url(#st-gold)" strokeWidth="3" />
      <path d="M64 152 Q100 160 136 152" fill="none" stroke="url(#st-gold)" strokeWidth="2.4" />
      {/* neck */}
      <path d="M91 96 L91 116 Q100 124 109 116 L109 96Z" fill={SKIN_F} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M91 108 Q100 116 109 108 L109 99 Q100 106 91 99Z" fill="#00000020" />
      {/* layered gold necklaces (galobandh) */}
      <path d="M80 112 Q100 134 120 112" fill="none" stroke="url(#st-gold)" strokeWidth="5.4" strokeLinecap="round" />
      <path d="M84 118 Q100 142 116 118" fill="none" stroke={GOLD_D} strokeWidth="3" strokeDasharray="3.4 2.6" strokeLinecap="round" />
      <path d="M78 124 Q100 156 122 124" fill="none" stroke="#fff3c4" strokeWidth="2" strokeDasharray="1 4.5" strokeLinecap="round" />
      <path d="M100 146 l-5 8 l5 6 l5 -6z" fill="url(#st-gold)" stroke={INK} strokeWidth="1" /><circle cx="100" cy="154" r="2.1" fill="#d4141c" />

      {/* hair under the pichora */}
      <path d="M72 66 C70 38 88 28 100 28 C112 28 130 38 128 66 C124 52 112 44 100 44 C88 44 76 52 72 66Z" fill="url(#st-hair)" stroke={INK} strokeWidth="1.2" />
      <Face skin={SKIN_F} shade="#c98d66" mood={mood} look={look} lip="#c1121f" />
      {/* hair parting + sindoor */}
      <path d="M100 38 L100 50" stroke="#d4141c" strokeWidth="2.2" strokeLinecap="round" />

      {/* nath: the big Kumaoni nose ring with pearls */}
      <circle cx="92" cy="91" r="14.5" fill="none" stroke="url(#st-gold)" strokeWidth="2.6" />
      <circle cx="92" cy="91" r="14.5" fill="none" stroke={INK} strokeWidth="0.7" opacity="0.5" />
      {[-60, -20, 20, 60, 100, 140, 180, 220].map((a, i) => { const r = (a * Math.PI) / 180; return <circle key={i} cx={+(92 + Math.cos(r) * 14.5).toFixed(2)} cy={+(91 + Math.sin(r) * 14.5).toFixed(2)} r={i % 2 ? 1.5 : 2.1} fill={i % 2 ? "#d4141c" : "#fffaf2"} stroke="#8a6a20" strokeWidth="0.4" />; })}
      <circle cx="92" cy="105.5" r="3" fill="#fffaf2" stroke="#8a6a20" strokeWidth="0.5" />
      <circle cx="98.6" cy="86" r="1.6" fill="url(#st-gold)" />
      <path d="M78 88 Q66 80 69 70" stroke="url(#st-gold)" strokeWidth="1.4" fill="none" />
      {/* jhumka earrings */}
      {[74.5, 125.5].map((x) => (<g key={x}><circle cx={x} cy="80" r="2.8" fill="url(#st-gold)" stroke={INK} strokeWidth="0.7" /><path d={`M${x - 3.4} 83 Q${x} 96 ${x + 3.4} 83Z`} fill="url(#st-gold)" stroke={INK} strokeWidth="0.8" /><circle cx={x} cy="96.4" r="1.5" fill="#d4141c" /></g>))}

      {/* pichora over the head & shoulders */}
      <path d="M62 84 C52 24 148 24 138 84 C136 56 122 40 100 40 C78 40 64 56 62 84Z" fill={pichora} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M62 84 C42 124 38 178 38 232 L64 238 C64 178 70 134 82 102Z" fill={pichora} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M138 84 C158 124 162 178 162 232 L136 238 C136 178 130 134 118 102Z" fill={pichora} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M38 232 L64 238 M162 232 L136 238" stroke="#d4141c" strokeWidth="5" />
      <path d="M64 56 C70 30 130 30 136 56" fill="none" stroke="#d4141c" strokeWidth="3.4" opacity="0.9" />
      {/* maang tikka + bindi */}
      <path d="M100 44 V57" stroke="url(#st-gold)" strokeWidth="1.8" /><circle cx="100" cy="60.5" r="4.4" fill="url(#st-gold)" stroke={INK} strokeWidth="0.8" /><circle cx="100" cy="60.5" r="1.9" fill="#d4141c" />
      <circle cx="100" cy="67" r="1.9" fill="#d4141c" />

      {/* left arm: hangs, or lifts / points / wags */}
      <g className={`armSL armSL-${armL}`}>
        <Limb d="M74 122 Q58 170 62 224" w={12} color={SKIN_F} />
        <path d="M64 114 Q54 122 56 148 L78 150 Q80 126 80 114Z" fill="url(#st-blouse)" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M56 146 Q67 152 78 148" fill="none" stroke="url(#st-gold)" strokeWidth="2.6" />
        <path d="M54 206 Q62 212 70 206 L69 214 Q62 219 55 214Z" fill="#d4141c" stroke={INK} strokeWidth="0.9" />
        <path d="M54 211 H70" stroke="url(#st-gold)" strokeWidth="2" />
        <Hand x={62} y={236} skin={SKIN_F} s={0.9} mehendi />
      </g>
      {hands === "hold" ? (
        <>
          <Limb d="M126 122 Q158 184 176 228" w={12} color={SKIN_F} />
          <path d="M136 114 Q146 122 144 148 L122 150 Q120 126 120 114Z" fill="url(#st-blouse)" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M144 146 Q133 152 122 148" fill="none" stroke="url(#st-gold)" strokeWidth="2.6" />
          <path d="M168 208 L182 215" stroke="#d4141c" strokeWidth="5" strokeLinecap="round" />
          <Hand x={178} y={238} skin={SKIN_F} s={0.9} mehendi />
        </>
      ) : (
        <>
          <Limb d="M126 122 Q142 176 138 224" w={12} color={SKIN_F} />
          <path d="M136 114 Q146 122 144 148 L122 150 Q120 126 120 114Z" fill="url(#st-blouse)" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M144 146 Q133 152 122 148" fill="none" stroke="url(#st-gold)" strokeWidth="2.6" />
          <path d="M131 206 Q139 212 147 206 L146 214 Q139 219 132 214Z" fill="#d4141c" stroke={INK} strokeWidth="0.9" />
          <path d="M131 211 H147" stroke="url(#st-gold)" strokeWidth="2" />
          <Hand x={138} y={236} skin={SKIN_F} s={0.9} mehendi />
        </>
      )}
    </svg>
  );
}

// ---------- Abhishek: groom in an ivory sherwani and turban ----------
export type Arm = "down" | "reach" | "pull" | "up" | "point" | "wag";

export function Abhishek({ walking = false, arm = "down", hands = "hold", mood = "smile", look = 0 }: { walking?: boolean; arm?: Arm; hands?: "hold" | "free"; mood?: Mood; look?: number }) {
  return (
    <svg viewBox="0 0 200 420" style={{ overflow: "visible" }} className={`h-full w-auto${walking ? " walk" : ""}`} aria-label="Abhishek in groom dress">
      <defs>
        <linearGradient id="ab-sher" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e9d2a0" /><stop offset="0.35" stopColor="#fff4d6" /><stop offset="0.7" stopColor="#f6e4b6" /><stop offset="1" stopColor="#d9bf88" /></linearGradient>
        <linearGradient id="ab-safa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffc94a" /><stop offset="0.55" stopColor="#f08a1c" /><stop offset="1" stopColor="#c8620f" /></linearGradient>
        <linearGradient id="ab-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff3c4" /><stop offset="0.5" stopColor="#f2c75c" /><stop offset="1" stopColor="#b8862b" /></linearGradient>
        <linearGradient id="ab-stole" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c8203f" /><stop offset="1" stopColor="#7e0f26" /></linearGradient>
        <linearGradient id="ab-pants" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f4e8c8" /><stop offset="0.5" stopColor="#fffaf0" /><stop offset="1" stopColor="#e3d3a8" /></linearGradient>
      </defs>

      {/* safa tail hanging down his back */}
      <path d="M76 52 C58 80 48 130 52 196 L68 192 C66 138 74 98 90 66Z" fill="url(#ab-safa)" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />

      {/* legs: churidar with gathered ankles + mojari */}
      <g className="legL">
        <path d="M70 318 L99 318 L96 392 L72 392Z" fill="url(#ab-pants)" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
        {[352, 360, 368, 376, 384].map((y) => (<path key={y} d={`M72 ${y} Q84 ${y + 3} 96 ${y}`} stroke="#00000024" strokeWidth="1.2" fill="none" />))}
        <path d="M66 392 H99 C105 408 82 413 70 412 C58 411 62 400 66 392Z" fill="url(#ab-gold)" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M70 402 q10 -4 24 0" stroke="#8a4a10" strokeWidth="1.6" fill="none" />
      </g>
      <g className="legR">
        <path d="M101 318 L130 318 L128 392 L104 392Z" fill="url(#ab-pants)" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
        {[352, 360, 368, 376, 384].map((y) => (<path key={y} d={`M104 ${y} Q116 ${y + 3} 128 ${y}`} stroke="#00000024" strokeWidth="1.2" fill="none" />))}
        <path d="M101 392 H134 C140 400 142 411 130 412 C118 413 95 408 101 392Z" fill="url(#ab-gold)" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M106 402 q10 -4 24 0" stroke="#8a4a10" strokeWidth="1.6" fill="none" />
      </g>

      {/* sherwani */}
      <path d="M58 112 L142 112 C150 160 152 200 152 232 L158 342 Q100 358 42 342 L48 232 C48 200 50 160 58 112Z" fill="url(#ab-sher)" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M52 250 C58 290 56 320 50 340 M148 250 C142 290 144 320 150 340" stroke="#00000022" strokeWidth="2" fill="none" />
      <path d="M100 124 V346" stroke={GOLD_D} strokeWidth="2" />
      {[146, 178, 210, 242, 274, 306].map((y) => (<g key={y}><circle cx="100" cy={y} r="4.4" fill="url(#ab-gold)" stroke={INK} strokeWidth="1" /><circle cx="99" cy={y - 1} r="1.2" fill="#fff" opacity="0.7" /></g>))}
      {/* embroidered bands */}
      <path d="M44 330 Q100 346 156 330 L157 342 Q100 358 43 342Z" fill="url(#ab-gold)" stroke={INK} strokeWidth="1" />
      {Array.from({ length: 9 }).map((_, i) => (<path key={i} d={`M${54 + i * 11.5} ${338 + Math.sin(i * 0.7) * 3} l3 -3.4 l3 3.4 l-3 3.4z`} fill="#8a3a12" opacity="0.8" />))}
      {[[66, 196], [134, 196], [66, 262], [134, 262]].map(([x, y], i) => (<g key={i} transform={`translate(${x} ${y})`} opacity="0.9"><path d="M0 -8 l6 8 l-6 8 l-6 -8z" fill="none" stroke={GOLD_D} strokeWidth="1.4" /><circle r="2" fill={GOLD} /></g>))}
      <path d="M58 130 Q76 160 70 186 M142 130 Q124 160 130 186" stroke={GOLD} strokeWidth="1.8" fill="none" strokeDasharray="2 3" opacity="0.9" />
      {/* collar */}
      <path d="M80 106 L100 128 L120 106 L120 98 L80 98Z" fill="#fff8e1" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M82 104 L100 123 L118 104" fill="none" stroke="url(#ab-gold)" strokeWidth="2" />
      {/* moti mala */}
      <path d="M78 112 Q100 156 122 112" fill="none" stroke="#fffaf0" strokeWidth="4.6" strokeDasharray="0.1 6" strokeLinecap="round" />
      <path d="M82 114 Q100 150 118 114" fill="none" stroke="#e9dcc0" strokeWidth="3.4" strokeDasharray="0.1 6" strokeLinecap="round" />
      <circle cx="100" cy="148" r="3.2" fill="#d4141c" stroke="#fff3c4" strokeWidth="1" />
      {/* stole */}
      <path d="M60 122 L110 208 L152 336" stroke={INK} strokeWidth="18.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M60 122 L110 208 L152 336" stroke="url(#ab-stole)" strokeWidth="16" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M60 122 L110 208 L152 336" stroke={GOLD} strokeWidth="2" fill="none" strokeDasharray="3 6" />

      {/* arms */}
      {hands === "hold" ? (
        <>
          <Limb d="M62 122 Q30 188 30 244" w={22} color="#f3e2b4" />
          <path d="M19 236 H41" stroke="url(#ab-gold)" strokeWidth="5.4" />
          <Hand x={30} y={259} skin={SKIN_M} s={1.05} />
        </>
      ) : (
        <>
          <Limb d="M62 122 Q54 182 56 244" w={22} color="#f3e2b4" />
          <path d="M45 236 H67" stroke="url(#ab-gold)" strokeWidth="5.4" />
          <Hand x={56} y={259} skin={SKIN_M} s={1.05} />
        </>
      )}
      {/* free arm: hangs down, lifts to reach the handle, then tugs */}
      <g className={`armR arm-${arm}`}>
        <Limb d="M138 122 Q156 180 148 244" w={22} color="#f3e2b4" />
        <path d="M137 236 H159" stroke="url(#ab-gold)" strokeWidth="5.4" />
        <Hand x={148} y={257} skin={SKIN_M} s={1.05} />
      </g>

      {/* neck + head */}
      <path d="M90 90 L90 110 Q100 118 110 110 L110 90Z" fill={SKIN_M} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M90 104 Q100 112 110 104 L110 93 Q100 100 90 93Z" fill="#00000024" />
      <Face skin={SKIN_M} shade="#b27d56" blush={false} mood={mood} look={look} male />
      {/* moustache + stubble hint */}
      <path d="M88 87 Q94 83 100 86 Q106 83 112 87 Q106 91 100 89.6 Q94 91 88 87Z" fill="#1c0f0a" stroke={INK} strokeWidth="0.6" />
      <path d="M86 94 Q100 108 114 94" fill="none" stroke="#00000014" strokeWidth="3" />
      {/* tilak */}
      <path d="M100 47 v8" stroke="#d4141c" strokeWidth="2.8" strokeLinecap="round" />
      {/* hair at the edge of the turban */}
      <path d="M72 62 C72 54 78 50 84 50 L84 56 C78 56 76 60 76 66Z M128 62 C128 54 122 50 116 50 L116 56 C122 56 124 60 124 66Z" fill="#150b08" />
      {/* safa (turban): wound layers */}
      <path d="M68 62 C60 12 140 12 132 62 C122 46 78 46 68 62Z" fill="url(#ab-safa)" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M70 52 C88 30 120 28 130 50 M68 44 C92 20 126 22 132 42 M74 34 C94 16 120 16 126 32 M72 58 C90 44 112 44 128 58" stroke="#9a4a0c" strokeWidth="1.5" fill="none" opacity="0.85" />
      <path d="M72 50 C84 34 104 28 118 32" stroke="#ffe08a" strokeWidth="2.4" fill="none" opacity="0.7" strokeLinecap="round" />
      <path d="M68 62 C78 52 122 52 132 62" stroke={GOLD_D} strokeWidth="3.2" fill="none" />
      {/* kalgi brooch + plume */}
      <path d="M100 52 L90 36 Q100 16 110 36Z" fill="url(#ab-gold)" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      <circle cx="100" cy="45" r="5" fill="#d4141c" stroke="#fff3c4" strokeWidth="1.4" />
      <path d="M100 30 Q94 12 104 4 Q111 15 106 28" stroke="#fff3c4" strokeWidth="2" fill="none" />
      <path d="M98 28 Q92 14 98 8 M104 28 Q112 14 106 6" stroke="#ffe9a8" strokeWidth="1.3" fill="none" />
    </svg>
  );
}

function Hearts() {
  return (
    <div className="pointer-events-none absolute left-[40%] top-[-3%]" aria-hidden>
      {[0, 1, 2, 3].map((i) => (
        <motion.span key={i} className="absolute text-2xl drop-shadow-[0_0_8px_rgba(255,120,150,0.9)]" style={{ left: (i - 1.5) * 18 }} animate={{ y: [0, -60 - i * 8], opacity: [0, 1, 0], scale: [0.6, 1.1, 0.8] }} transition={{ duration: 3.2, delay: i * 0.8, repeat: Infinity, ease: "easeOut" }}>
          {i % 2 ? "💛" : "💗"}
        </motion.span>
      ))}
    </div>
  );
}

export function Bubble({ text, align = "center" }: { text: string; align?: "center" | "right" | "left" | "start" }) {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0, y: 10 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0, opacity: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 16 }}
      className={`font-deva absolute bottom-full left-1/2 z-30 mb-2 w-max max-w-[min(50vw,250px)] rounded-2xl bg-white px-3 py-1.5 text-center text-base leading-snug text-night shadow-xl @2xl:text-lg ${align === "right" ? "-translate-x-[72%]" : align === "left" ? "-translate-x-[28%]" : align === "start" ? "translate-x-[6%]" : "-translate-x-1/2"}`}
    >
      {text}
      <span className={`absolute top-full h-3 w-3 -translate-x-1/2 -translate-y-1.5 rotate-45 bg-white ${align === "right" ? "left-[72%]" : align === "left" ? "left-[28%]" : align === "start" ? "left-[14%]" : "left-1/2"}`} />
    </motion.div>
  );
}

function Walker({ children, fromX, delay, go, style, bubble, bubbleAlign, walking, onArrive }: { children: React.ReactNode; fromX: string; delay: number; go: boolean; style: React.CSSProperties; bubble?: string; bubbleAlign?: "center" | "right"; walking: boolean; onArrive: () => void }) {
  return (
    <motion.div className="relative" style={style} initial={{ x: fromX, opacity: 0 }} animate={go ? { x: 0, opacity: 1 } : { x: fromX, opacity: 0 }} transition={{ delay, duration: 2.6, ease: "easeOut" }} onAnimationComplete={() => go && onArrive()}>
      <AnimatePresence>{bubble && <Bubble key={bubble} text={bubble} align={bubbleAlign} />}</AnimatePresence>
      {/* both bob in sync so their joined hands stay together */}
      <motion.div className="h-full" animate={{ y: walking ? [0, -9, 0] : [0, -5, 0] }} transition={{ duration: walking ? 0.6 : 1.8, repeat: Infinity, ease: "easeInOut" }}>
        {children}
      </motion.div>
      <div className="absolute -bottom-1 left-1/2 h-3 w-[70%] -translate-x-1/2 rounded-full bg-black/35 blur-md" />
    </motion.div>
  );
}

// Abhishek is 14% taller than Stuti; the negative margin makes their hands meet exactly.
export default function Couple({ delay = 0, height = "clamp(230px, 36svh, 380px)", bubbles, walking = false, arm = "down" }: { delay?: number; height?: string; bubbles?: { bride?: string; groom?: string }; walking?: boolean; arm?: Arm }) {
  const ref = useRef<HTMLDivElement>(null);
  const go = useInView(ref, { once: true });
  const [arrived, setArrived] = useState(false);
  const stepping = walking || (go && !arrived);
  return (
    <div ref={ref} className="pointer-events-none relative flex items-end" style={{ ["--h" as string]: height, height: "calc(var(--h) * 1.14)" }}>
      <Walker go={go} delay={delay} fromX="-70vw" walking={stepping} onArrive={() => setArrived(true)} style={{ height: "var(--h)", zIndex: 2 }} bubble={bubbles?.bride}><Stuti walking={stepping} /></Walker>
      <Walker go={go} delay={delay} fromX="70vw" walking={stepping} onArrive={() => setArrived(true)} style={{ height: "calc(var(--h) * 1.14)", marginLeft: "calc(var(--h) * -0.1338)", zIndex: 1 }} bubble={bubbles?.groom} bubbleAlign="right"><Abhishek walking={stepping} arm={arm} /></Walker>
      <Hearts />
    </div>
  );
}
