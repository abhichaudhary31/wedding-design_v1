"use client";
import { useEffect, useState } from "react";

type Bit = { l: number; s: number; d: number; dl: number; dx: number; r: number; k: number };

// Jasmine blossoms and red rose petals showering down, as in the save-the-date picture.
function Jasmine({ s }: { s: number }) {
  return (
    <svg width={s} height={s} viewBox="-20 -20 40 40" aria-hidden>
      {Array.from({ length: 5 }, (_, i) => (<ellipse key={i} cx="0" cy="-9" rx="5.6" ry="9.4" fill="#fffaf0" stroke="#e6d9bd" strokeWidth="0.7" transform={`rotate(${i * 72})`} />))}
      <circle r="3.4" fill="#e9b94c" /><circle cx="-0.8" cy="-0.8" r="1.1" fill="#fff6d0" />
    </svg>
  );
}
function RosePetal({ s }: { s: number }) {
  return (
    <svg width={s} height={s * 0.9} viewBox="0 0 40 36" aria-hidden>
      <path d="M20 2 C34 4 40 18 32 28 C26 35 14 35 8 28 C0 18 6 4 20 2Z" fill="#c4161f" />
      <path d="M20 2 C34 4 40 18 32 28 C26 35 14 35 8 28" fill="none" stroke="#7d0a12" strokeWidth="1.2" opacity="0.7" />
      <path d="M12 10 C16 6 24 6 28 10" fill="none" stroke="#ff8d8d" strokeWidth="1.8" strokeLinecap="round" opacity="0.55" />
    </svg>
  );
}

export default function FlowerShower({ count = 30 }: { count?: number }) {
  const [bits, setBits] = useState<Bit[]>([]);
  useEffect(() => {
    const r = Math.random;
    setBits(Array.from({ length: count }, (_, i) => ({ l: r() * 100, s: 14 + r() * 16, d: 9 + r() * 8, dl: -r() * 10, dx: (r() - 0.5) * 160, r: r() * 360, k: i % 3 === 0 ? 1 : 0 })));
  }, [count]);
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {bits.map((b, i) => (
        <span key={i} className="shower-fall absolute block" style={{ left: `${b.l}%`, top: "-8%", animationDuration: `${b.d}s`, animationDelay: `${b.dl}s`, ["--dx" as string]: `${b.dx}px`, ["--r" as string]: `${b.r}deg`, filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.35))" }}>
          {b.k ? <RosePetal s={b.s} /> : <Jasmine s={b.s} />}
        </span>
      ))}
    </div>
  );
}
