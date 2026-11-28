"use client";
import { useEffect, useState } from "react";

const TARGET = new Date("2027-02-16T00:00:00+05:30").getTime();

export default function Countdown({ dark = false }: { dark?: boolean }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = Math.max(0, TARGET - (now ?? TARGET));
  const items = [
    ["Days", Math.floor(diff / 86400000)],
    ["Hours", Math.floor(diff / 3600000) % 24],
    ["Minutes", Math.floor(diff / 60000) % 60],
    ["Seconds", Math.floor(diff / 1000) % 60],
  ] as const;
  return (
    <div className="grid grid-cols-4 gap-2 @2xl:gap-5">
      {items.map(([label, v]) => (
        <div key={label} className={dark
          ? "flex aspect-[6/5] flex-col items-center justify-center rounded-xl border-2 border-[#d9a93a] bg-[#2a0e05]/70 shadow-[inset_0_0_0_2px_rgba(241,219,178,0.25),0_6px_14px_rgba(10,2,0,0.5)] backdrop-blur-sm"
          : "flex aspect-[4/5] flex-col items-center justify-center rounded-2xl border-2 border-[#d9a93a] bg-gradient-to-b from-[#fffdf5] to-[#f6e6bd] shadow-[inset_0_0_0_3px_#fff3d2,0_6px_14px_rgba(90,58,22,0.25)]"}>
          <span className={dark ? "text-[8.4cqw] font-semibold tabular-nums leading-none text-[#f6e4bd]" : "text-[8cqw] font-semibold tabular-nums leading-none text-[#7a4a14] @2xl:text-6xl"} style={{ fontFamily: "var(--font-cormorant), serif" }}>{now === null ? "--" : String(v).padStart(2, "0")}</span>
          <span className={dark ? "mt-1.5 text-[2.5cqw] font-semibold uppercase tracking-[0.18em] text-[#d9b877]" : "mt-2 text-[2.6cqw] font-semibold uppercase tracking-[0.18em] text-[#8a6a3a] @2xl:text-sm"}>{label}</span>
        </div>
      ))}
    </div>
  );
}
