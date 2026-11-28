"use client";

// Little bunnies hopping across the hillside meadows. They live in the same coordinate space as the painting,
// so they scroll with it.
export function Bunny({ x, y, dist, dur, hop, delay = 0, tone = 0, scale = 1 }: { x: number; y: number; dist: number; dur: number; hop: number; delay?: number; tone?: number; scale?: number }) {
  const fur = ["#f7f1e6", "#d9c3a3", "#efe3d0"][tone % 3];
  const shade = ["#d9cfbd", "#b89a74", "#d6c3a8"][tone % 3];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* travels back and forth, turning around at each end */}
      <g className="bunny-pace" style={{ ["--d" as string]: `${dist}px`, animationDuration: `${dur}s`, animationDelay: `${delay}s` }}>
        {/* the hop */}
        <g className="bunny-hop" style={{ animationDuration: `${hop}s`, animationDelay: `${delay}s` }}>
          <ellipse cx="0" cy="1" rx="13" ry="2.6" fill="#000" opacity="0.14" />
          {/* tail */}
          <circle cx="-13" cy="-9" r="4" fill="#fff" stroke={shade} strokeWidth="0.7" />
          {/* body */}
          <path d="M-14 -5 C-15 -17 -4 -20 4 -17 C12 -15 14 -7 9 -2 C5 1 -9 1 -14 -5Z" fill={fur} stroke={shade} strokeWidth="0.8" />
          <path d="M-12 -4 C-6 -1 4 -1 9 -3" fill="none" stroke={shade} strokeWidth="0.8" opacity="0.5" />
          {/* back leg */}
          <path d="M-8 -3 C-14 -2 -14 2 -8 2 L-1 2" fill={fur} stroke={shade} strokeWidth="0.8" strokeLinejoin="round" />
          {/* head */}
          <ellipse cx="9" cy="-16" rx="6.2" ry="5.4" fill={fur} stroke={shade} strokeWidth="0.8" />
          <ellipse cx="6.4" cy="-27" rx="2.3" ry="8.4" fill={fur} stroke={shade} strokeWidth="0.8" transform="rotate(-8 6.4 -27)" />
          <ellipse cx="6.5" cy="-26.5" rx="1.1" ry="6" fill="#f3b9b9" transform="rotate(-8 6.4 -27)" />
          <ellipse cx="11.4" cy="-27.4" rx="2.1" ry="8" fill={fur} stroke={shade} strokeWidth="0.8" transform="rotate(10 11.4 -27)" />
          <ellipse cx="11.4" cy="-27" rx="1" ry="5.6" fill="#f3b9b9" transform="rotate(10 11.4 -27)" />
          {/* face */}
          <circle cx="11.6" cy="-17" r="1.1" fill="#3a2418" /><circle cx="12" cy="-17.4" r="0.35" fill="#fff" />
          <circle cx="14.8" cy="-14.8" r="1" fill="#e58a8a" />
          <path d="M14.4 -13.6 q-1 1.2 -2.4 0.8" fill="none" stroke={shade} strokeWidth="0.6" />
          {/* front paw */}
          <path d="M5 -2 q3 1.5 6 0" fill="none" stroke={shade} strokeWidth="1.4" strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
}

export default function Rabbits({ viewH }: { viewH: number }) {
  return (
    <svg viewBox={`-150 0 700 ${viewH}`} preserveAspectRatio="xMidYMid slice" className="rabbit-layer pointer-events-none absolute left-0 top-0 h-full w-full" aria-hidden>
      <Bunny x={20} y={806} dist={130} dur={46} hop={0.9} scale={1.8} />
      <Bunny x={90} y={1092} dist={150} dur={58} hop={0.85} delay={-20} tone={2} scale={1.8} />
    </svg>
  );
}
