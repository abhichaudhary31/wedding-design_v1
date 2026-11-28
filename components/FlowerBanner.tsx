"use client";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { PALETTE, sprite } from "./flowerSprites";

type F = { x: number; y: number; r: number; spr: number; rot: number; bloomAt: number; phase: number };

// "Shadi Wala Ghar" — a plaque hung from two flower strings, its rim studded with blooming flowers.
export default function FlowerBanner({ text, show }: { text: string; show: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const showRef = useRef(show);
  const t0 = useRef<number | null>(null);
  useEffect(() => { showRef.current = show; }, [show]);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d")!;
    const W = 1000, H = 330, dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = W * dpr; cv.height = H * dpr;
    const spr = PALETTE.flatMap((c) => [sprite(c, 5), sprite(c, 8)]);

    // plaque rectangle and the flowers that run around its rim
    const X0 = 50, Y0 = 50, X1 = W - 50, Y1 = H - 40, R = 46;
    const pts: { x: number; y: number }[] = [];
    const step = 33;
    const seg = (x0: number, y0: number, x1: number, y1: number) => {
      const len = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(len / step));
      for (let i = 0; i < n; i++) pts.push({ x: x0 + ((x1 - x0) * i) / n, y: y0 + ((y1 - y0) * i) / n });
    };
    const arc = (cx: number, cy: number, a0: number, a1: number) => {
      const n = Math.max(2, Math.round((R * Math.abs(a1 - a0)) / step));
      for (let i = 0; i < n; i++) { const a = a0 + ((a1 - a0) * i) / n; pts.push({ x: cx + Math.cos(a) * R, y: cy + Math.sin(a) * R }); }
    };
    seg(X0 + R, Y0, X1 - R, Y0); arc(X1 - R, Y0 + R, -Math.PI / 2, 0);
    seg(X1, Y0 + R, X1, Y1 - R); arc(X1 - R, Y1 - R, 0, Math.PI / 2);
    seg(X1 - R, Y1, X0 + R, Y1); arc(X0 + R, Y1 - R, Math.PI / 2, Math.PI);
    seg(X0, Y1 - R, X0, Y0 + R); arc(X0 + R, Y0 + R, Math.PI, Math.PI * 1.5);

    const flowers: F[] = pts.map((p, i) => ({
      x: p.x, y: p.y, r: 21 + Math.random() * 7, spr: (i * 3 + (Math.random() < 0.3 ? 1 : 0)) % spr.length,
      rot: Math.random() * 6.28, bloomAt: (i / pts.length) * 1.6 + Math.random() * 0.1, phase: Math.random() * 6.28,
    }));
    // flowers up the two hanging strings
    const strand = (x: number) => { for (let y = 8; y < Y0 - 8; y += 26) flowers.push({ x, y, r: 16, spr: Math.floor(Math.random() * spr.length), rot: Math.random() * 6.28, bloomAt: 0.1 + (y / Y0) * 0.3, phase: Math.random() * 6.28 }); };
    strand(170); strand(W - 170);

    const easeOutBack = (t: number) => 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2);
    let raf = 0;
    const draw = (now: number) => {
      if (showRef.current && t0.current === null) t0.current = now;
      const el = t0.current === null ? -1 : (now - t0.current) / 1000;   // seconds since the banner appeared
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      if (el >= 0) {
        // the two strings
        ctx.strokeStyle = "#4f8a3c"; ctx.lineWidth = 3;
        for (const x of [170, W - 170]) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, Y0); ctx.stroke(); }
        ctx.shadowColor = "rgba(90,50,10,0.35)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2;
        for (const f of flowers) {
          const local = Math.min(1, Math.max(0, (el - 0.5 - f.bloomAt) / 0.45));
          if (local <= 0) continue;
          const s = easeOutBack(local) * f.r * 2.1 * (1 + Math.sin(now / 600 + f.phase) * 0.03);
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rot + (1 - local) * 1.4 + Math.sin(now / 1100 + f.phase) * 0.1);
          ctx.drawImage(spr[f.spr], -s / 2, -s / 2, s, s);
          ctx.restore();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <motion.div
      className="relative mx-auto origin-top"
      style={{ width: "100%", aspectRatio: "1000 / 330", containerType: "inline-size" }}
      initial={{ y: "-130%", rotate: 0 }}
      animate={show ? { y: 0, opacity: 1, rotate: [3.2, -2.2, 1.4, -0.8, 0.4, 0] } : { y: "-135%", opacity: 0.2, rotate: 0 }}
      transition={show ? { y: { type: "spring", stiffness: 70, damping: 11 }, rotate: { duration: 3.2, ease: "easeOut" } } : { y: { duration: 3.4, ease: [0.45, 0, 0.25, 1] }, opacity: { duration: 3.4, ease: "easeIn" }, rotate: { duration: 0.6 } }}
    >
      {/* the plaque */}
      <div className="absolute rounded-[4.6cqw] shadow-[0_1.2cqw_2.4cqw_rgba(70,40,10,0.35)]" style={{ left: "5%", right: "5%", top: "15.2%", bottom: "12.1%", background: "linear-gradient(180deg,#fff9ea 0%,#f9e9c2 100%)", border: "0.5cqw solid #d9a93a", boxShadow: "inset 0 0 0 0.9cqw #fff3d2, inset 0 0 0 1.2cqw rgba(217,169,58,0.55), 0 1.2cqw 2.4cqw rgba(70,40,10,0.35)" }} />
      <motion.div className="absolute inset-x-0 text-center" style={{ top: "37%" }} initial={{ opacity: 0 }} animate={{ opacity: show ? 1 : 0 }} transition={{ delay: show ? 1.4 : 0, duration: 1.2 }}>
        <span className="brush-title block whitespace-nowrap leading-none" style={{ fontSize: "10.2cqw" }}>{text}</span>
      </motion.div>
      <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden />
    </motion.div>
  );
}
