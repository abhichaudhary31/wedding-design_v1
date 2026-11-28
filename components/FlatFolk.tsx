"use client";

// Flat, faceless folk figures in bold shapes — Kumaoni women in dotted pichora shawls, men in topis — the kind of
// storybook illustration used on traditional invitations. Drawn at a standing height of about 310 units, feet at (0,0).
const SKIN = "#e8b68e", SKIN_D = "#d19a70", HAIR = "#1a1214";

export function DotDefs() {
  return (
    <defs>
      <pattern id="ff-dots" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#e4802a" /><circle cx="7" cy="7" r="3.3" fill="#7a1a14" /></pattern>
      <pattern id="ff-dots-r" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#b02a2a" /><circle cx="7" cy="7" r="3" fill="#f2c75c" /></pattern>
    </defs>
  );
}

type Arms = "down" | "out" | "up" | "pray" | "clap" | "hold" | "rest";
const arm = (side: 1 | -1, a: Arms) => {
  const sx = side * 26, sy = -222;
  switch (a) {
    case "out": return { d: `M${sx} ${sy} L${side * 140} ${-214}`, hx: side * 146, hy: -214 };
    case "up": return { d: `M${sx} ${sy} L${side * 52} ${-312}`, hx: side * 54, hy: -320 };
    case "pray": return { d: `M${sx} ${sy} Q${side * 36} ${-186} ${side * 4} ${-204}`, hx: side * 2, hy: -206 };
    case "clap": return { d: `M${sx} ${sy} Q${side * 40} ${-190} ${side * 8} ${-206}`, hx: side * 6, hy: -208 };
    case "hold": return { d: `M${sx} ${sy} Q${side * 50} ${-196} ${side * 46} ${-166}`, hx: side * 46, hy: -160 };
    case "rest": return { d: `M${sx} ${sy} Q${side * 38} ${-186} ${side * 22} ${-140}`, hx: side * 22, hy: -134 };
    default: return { d: `M${sx} ${sy} Q${side * 40} ${-182} ${side * 34} ${-138}`, hx: side * 34, hy: -132 };
  }
};

function Hand({ x, y, mehndi = false }: { x: number; y: number; mehndi?: boolean }) {
  return (<g><circle cx={x} cy={y} r="10" fill={SKIN} />{mehndi && <g fill="#8a3b1a" opacity="0.7"><circle cx={x} cy={y} r="3.6" /><circle cx={x - 5} cy={y + 4} r="1.6" /><circle cx={x + 5} cy={y + 4} r="1.6" /><circle cx={x} cy={y - 6} r="1.6" /></g>}</g>);
}

export function Woman({ x, y, s = 1, pose = "stand", arms = "down", skirt = "#c0392b", blouse = "#2a9d8f", shawl = "dots", flip = false, bangles = "#d4141c", mehndi = false, shawlOn = true }: { x: number; y: number; s?: number; pose?: "stand" | "sit"; arms?: Arms; skirt?: string; blouse?: string; shawl?: "dots" | "red" | "none"; flip?: boolean; bangles?: string; mehndi?: boolean; shawlOn?: boolean }) {
  const shift = pose === "sit" ? 92 : 0;
  const fill = shawl === "dots" ? "url(#ff-dots)" : shawl === "red" ? "url(#ff-dots-r)" : "none";
  const L = arm(-1, arms), R = arm(1, arms);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <g className="folk" style={{ animationDelay: `${-((x * 7 + y * 3) % 40) / 10}s` }}>
      {/* lower body */}
      {pose === "sit"
        ? (<g><ellipse cx="0" cy="2" rx="86" ry="11" fill="#000" opacity="0.15" /><path d="M-82 0 Q-86 -46 -34 -62 L34 -62 Q86 -46 82 0 Q0 16 -82 0Z" fill={skirt} /><path d="M-82 0 Q0 16 82 0" fill="none" stroke="#f2c75c" strokeWidth="5" /><ellipse cx="-58" cy="-2" rx="20" ry="9" fill={SKIN} /><ellipse cx="58" cy="-2" rx="20" ry="9" fill={SKIN} /></g>)
        : (<g><ellipse cx="0" cy="3" rx="58" ry="8" fill="#000" opacity="0.15" /><path d="M-34 -150 L34 -150 L56 0 L-56 0Z" fill={skirt} /><path d="M-52 -14 L52 -14" stroke="#f2c75c" strokeWidth="6" /><path d="M-36 -150 L-18 0 M0 -150 V0 M36 -150 L18 0" stroke="#00000022" strokeWidth="2.4" /><rect x="-22" y="-6" width="16" height="8" rx="4" fill={SKIN_D} /><rect x="6" y="-6" width="16" height="8" rx="4" fill={SKIN_D} /></g>)}
      <g transform={`translate(0 ${shift})`}>
        {/* shawl behind */}
        {shawl !== "none" && shawlOn && <path d="M-34 -252 Q-36 -310 0 -312 Q36 -310 34 -252 L46 -184 Q0 -170 -46 -184Z" fill={fill} stroke="#00000030" strokeWidth="1.6" />}
        {/* arms with bangles */}
        {[L, R].map((a, i) => (<g key={i}><path d={a.d} stroke={SKIN} strokeWidth="17" strokeLinecap="round" fill="none" /><path d={a.d} stroke={blouse} strokeWidth="19" strokeLinecap="round" fill="none" strokeDasharray="30 400" /><Hand x={a.hx} y={a.hy} mehndi={mehndi} /></g>))}
        {/* blouse */}
        <path d="M-30 -150 Q-36 -214 -22 -234 L22 -234 Q36 -214 30 -150Z" fill={blouse} stroke="#00000028" strokeWidth="1.6" />
        <path d="M-30 -152 H30" stroke="#f2c75c" strokeWidth="5" />
        {/* dotted drape across the chest */}
        {shawl !== "none" && <path d="M-26 -232 L14 -232 L40 -176 L22 -150 Z" fill={fill} stroke="#00000030" strokeWidth="1.4" />}
        <rect x="-8" y="-244" width="16" height="16" fill={SKIN} />
        {/* necklace */}
        <path d="M-16 -236 Q0 -214 16 -236" stroke="#d4141c" strokeWidth="5" fill="none" /><circle cx="0" cy="-222" r="4" fill="#f2c75c" />
        {/* head */}
        <ellipse cx="0" cy="-264" rx="22" ry="26" fill={SKIN} />
        <path d="M-23 -266 Q-26 -298 0 -300 Q26 -298 23 -266 Q16 -282 0 -284 Q-16 -282 -23 -266Z" fill={HAIR} />
        <path d="M0 -284 V-296" stroke="#c0392b" strokeWidth="2.6" />
        <circle cx="0" cy="-276" r="3" fill="#c0392b" />
        {/* shawl drawn over the hair line */}
        {shawl !== "none" && shawlOn && <path d="M-30 -262 Q-32 -312 0 -314 Q32 -312 30 -262 Q26 -286 0 -290 Q-26 -286 -30 -262Z" fill={fill} stroke="#00000030" strokeWidth="1.4" />}
        <path d="M-6 -262 Q0 -256 6 -262" stroke="#00000028" strokeWidth="1.6" fill="none" />
      </g>
      </g>
    </g>
  );
}

export function Man({ x, y, s = 1, pose = "stand", arms = "down", kurta = "#f4efe2", pants = "#e9e4cf", cap = "#f7f4ea", capBand = "#8a6a3a", flip = false, shirt }: { x: number; y: number; s?: number; pose?: "stand" | "sit"; arms?: Arms; kurta?: string; pants?: string; cap?: string; capBand?: string; flip?: boolean; shirt?: string }) {
  const shift = pose === "sit" ? 86 : 0;
  const L = arm(-1, arms), R = arm(1, arms);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <g className="folk" style={{ animationDelay: `${-((x * 5 + y * 2) % 40) / 10}s` }}>
      {pose === "sit"
        ? (<g><ellipse cx="0" cy="2" rx="90" ry="11" fill="#000" opacity="0.15" /><path d="M-86 0 Q-92 -40 -40 -58 L40 -58 Q92 -40 86 0 Q0 14 -86 0Z" fill={pants} stroke="#00000020" strokeWidth="1.6" /><path d="M-60 -8 H60" stroke="#00000018" strokeWidth="2" /><ellipse cx="-62" cy="-3" rx="20" ry="9" fill="#7a5a3a" /><ellipse cx="62" cy="-3" rx="20" ry="9" fill="#7a5a3a" /></g>)
        : (<g><ellipse cx="0" cy="3" rx="50" ry="7" fill="#000" opacity="0.15" /><path d="M-30 -112 H-2 L-4 0 H-32Z M2 -112 H30 L32 0 H4Z" fill={pants} stroke="#00000020" strokeWidth="1.6" /><ellipse cx="-20" cy="2" rx="18" ry="6" fill="#6a4a2a" /><ellipse cx="20" cy="2" rx="18" ry="6" fill="#6a4a2a" /></g>)}
      <g transform={`translate(0 ${shift})`}>
        {[L, R].map((a, i) => (<g key={i}><path d={a.d} stroke={shirt ?? kurta} strokeWidth="21" strokeLinecap="round" fill="none" /><path d={a.d} stroke="#00000018" strokeWidth="21" strokeLinecap="round" fill="none" strokeDasharray="1 400" /><circle cx={a.hx} cy={a.hy} r="11" fill={SKIN} /></g>))}
        <path d="M-34 -240 Q0 -250 34 -240 L42 -98 L-42 -98Z" fill={shirt ?? kurta} stroke="#00000028" strokeWidth="1.6" />
        <path d="M0 -236 V-100" stroke="#00000020" strokeWidth="2" />
        {[-210, -184, -158, -132].map((yy) => (<circle key={yy} cx="0" cy={yy} r="3" fill="#c9a86a" />))}
        <rect x="-9" y="-254" width="18" height="18" fill={SKIN_D} />
        <ellipse cx="0" cy="-272" rx="24" ry="27" fill={SKIN} /><ellipse cx="-24" cy="-272" rx="4" ry="7" fill={SKIN_D} /><ellipse cx="24" cy="-272" rx="4" ry="7" fill={SKIN_D} />
        <path d="M-25 -276 Q-27 -292 -14 -296 L-14 -280Z M25 -276 Q27 -292 14 -296 L14 -280Z" fill={HAIR} />
        {/* the topi */}
        <path d="M-27 -284 Q-28 -312 0 -314 Q28 -312 27 -284 L27 -278 L-27 -278Z" fill={cap} stroke="#00000030" strokeWidth="1.6" />
        <rect x="-28" y="-284" width="56" height="9" rx="2" fill={capBand} />
        <path d="M-10 -266 Q0 -260 10 -266" stroke="#00000028" strokeWidth="1.6" fill="none" />
        <path d="M-12 -258 Q0 -250 12 -258" stroke={HAIR} strokeWidth="3.2" fill="none" strokeLinecap="round" opacity="0.8" />
      </g>
      </g>
    </g>
  );
}

// a devotee seen from behind (for the foreground of the puja)
export function Back({ x, y, s = 1, who = "woman" }: { x: number; y: number; s?: number; who?: "woman" | "man" }) {
  return who === "woman" ? (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-120 0 Q-110 -150 -70 -190 Q0 -220 70 -190 Q110 -150 120 0Z" fill="#2a8a5a" /><path d="M-70 -190 Q-60 -300 0 -310 Q60 -300 70 -190 Q0 -168 -70 -190Z" fill="url(#ff-dots)" stroke="#00000030" strokeWidth="2" />
      <path d="M-44 -240 Q-30 -330 0 -336 Q30 -330 44 -240 Q0 -226 -44 -240Z" fill={HAIR} /><path d="M-50 -230 Q-60 -260 -40 -300 Q0 -330 40 -300 Q60 -260 50 -230" fill="url(#ff-dots)" opacity="0.95" />
      <path d="M-120 0 Q-110 -110 -74 -150 M120 0 Q110 -110 74 -150" fill="none" stroke="#00000024" strokeWidth="3" />
      <path d="M-56 -150 Q-70 -80 -40 -30 M56 -150 Q70 -80 40 -30" stroke={SKIN} strokeWidth="18" strokeLinecap="round" fill="none" /><circle cx="-34" cy="-28" r="11" fill={SKIN} /><circle cx="34" cy="-28" r="11" fill={SKIN} />
    </g>
  ) : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-130 0 Q-120 -150 -76 -190 Q0 -222 76 -190 Q120 -150 130 0Z" fill="#f8f5ec" stroke="#00000028" strokeWidth="2" />
      <path d="M-34 -196 Q0 -186 34 -196 L34 -220 L-34 -220Z" fill="#8a1f2a" />
      <ellipse cx="0" cy="-246" rx="40" ry="42" fill={SKIN_D} /><path d="M-42 -246 Q-44 -300 0 -304 Q44 -300 42 -246 Q0 -262 -42 -246Z" fill="#f7f4ea" stroke="#00000030" strokeWidth="2" /><path d="M-42 -258 H42" stroke="#8a6a3a" strokeWidth="9" />
    </g>
  );
}
