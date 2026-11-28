"use client";

// The village around the decorated house: a morning sky, snowy hills, pines, and a meadow with a path up to the steps.
// Drawn on the opening's 804 x 1634 stage.
export default function HouseBg() {
  const flowers = Array.from({ length: 90 }, (_, i) => ({ x: (i * 97 + 13) % 804, y: 1160 + ((i * 53) % 470), c: ["#ffd23f", "#ffffff", "#ff9fb2", "#ffb347", "#e24a8a"][i % 5], r: 3 + (i % 4) }));
  return (
    <svg viewBox="0 0 804 1634" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="hb-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bcdcf0" /><stop offset="0.3" stopColor="#d9ecf2" /><stop offset="0.5" stopColor="#fbeccb" /><stop offset="1" stopColor="#f6d9a8" /></linearGradient>
        <linearGradient id="hb-grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8cc65a" /><stop offset="1" stopColor="#4a9a48" /></linearGradient>
        <linearGradient id="hb-far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9db6d2" /><stop offset="1" stopColor="#cfe0e8" /></linearGradient>
        <linearGradient id="hb-mid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5f9a8c" /><stop offset="1" stopColor="#9fc9a8" /></linearGradient>
      </defs>
      <rect width="804" height="1634" fill="url(#hb-sky)" />
      <circle cx="610" cy="360" r="150" fill="#fff3c4" opacity="0.45" /><circle cx="610" cy="360" r="60" fill="#fff8dc" opacity="0.8" />
      {[[120, 220, 1.1], [520, 150, 0.9], [330, 330, 0.8], [700, 480, 1]].map(([x, y, s], i) => (<g key={i} transform={`translate(${x} ${y}) scale(${s})`} opacity="0.95"><ellipse cx="0" cy="14" rx="86" ry="16" fill="#cfe0f0" /><circle cx="-30" cy="-2" r="30" fill="#fff" /><circle cx="14" cy="-14" r="38" fill="#fff" /><circle cx="54" cy="0" r="26" fill="#fff" /></g>))}
      {/* snowy ridge */}
      <path d="M0 760 L70 690 L130 730 L220 620 L300 700 L360 660 L450 570 L540 680 L600 640 L690 700 L760 650 L804 690 V1100 H0Z" fill="url(#hb-far)" />
      <path d="M220 620 L188 664 L214 654 L230 676 L252 650Z M450 570 L414 624 L444 612 L460 640 L486 608Z M600 640 L580 668 L598 662 L610 678 L626 660Z" fill="#fff" opacity="0.95" />
      <path d="M0 860 Q150 780 320 840 T620 820 T804 850 V1100 H0Z" fill="url(#hb-mid)" />
      {Array.from({ length: 22 }, (_, i) => { const x = 20 + i * 38, y = 830 + Math.sin(i * 1.3) * 16; return (<g key={i} transform={`translate(${x} ${y}) scale(${0.7 + (i % 3) * 0.18})`}><rect x="-3" y="-4" width="6" height="22" fill="#4a3220" /><path d="M0 -70 L26 -30 L-26 -30Z M0 -48 L32 4 L-32 4Z" fill={i % 2 ? "#2b6e48" : "#1f5a3c"} /></g>); })}
      <path d="M0 960 Q200 900 410 940 T804 930 V1100 H0Z" fill="#7cb85a" opacity="0.9" />
      {/* the meadow and the path to the steps */}
      <path d="M0 1010 Q220 960 410 990 T804 975 V1634 H0Z" fill="url(#hb-grass)" />
      <path d="M356 1130 H466 L560 1634 H250Z" fill="#d6b98a" /><path d="M376 1130 H446 L520 1634 H290Z" fill="#e6cfa4" />
      {Array.from({ length: 12 }, (_, i) => (<ellipse key={i} cx={405 + Math.sin(i * 2) * 36} cy={1170 + i * 42} rx="5" ry="2.8" fill="#b9996a" opacity="0.7" />))}
      {flowers.map((f, i) => (<circle key={i} cx={f.x} cy={f.y} r={f.r} fill={f.c} opacity="0.95" />))}
      {Array.from({ length: 64 }, (_, i) => { const x = 6 + i * 12.6, y = 1130 + ((i * 41) % 480); return <path key={i} d={`M${x} ${y} q-4 -${14 + (i % 3) * 5} 2 -${22 + (i % 4) * 4}`} stroke={i % 3 ? "#4f9a46" : "#80c85a"} strokeWidth="3" strokeLinecap="round" fill="none" />; })}
      {/* bushes of flowers either side of the steps */}
      {[[40, 1250], [150, 1330], [690, 1260], [770, 1340]].map(([x, y], i) => (<g key={i} transform={`translate(${x} ${y})`}><ellipse cx="0" cy="10" rx="80" ry="22" fill="#000" opacity="0.12" /><ellipse cx="0" cy="-10" rx="76" ry="48" fill="#3f8a3e" />{Array.from({ length: 8 }, (_, k) => (<circle key={k} cx={-50 + k * 14} cy={-30 + ((k * 17) % 40)} r="10" fill={["#e24a8a", "#ff9fb2", "#fff", "#ffb347"][(k + i) % 4]} />))}</g>))}
    </svg>
  );
}
