"use client";
import { useEffect, useRef } from "react";
import { PALETTE, sprite } from "./flowerSprites";

// A loading spinner made of flowers: two counter-rotating rings of blooms with a chasing "pulse", and a blossom in the middle.
export default function FlowerSpinner({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d")!;
    const L = 400, dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = L * dpr; cv.height = L * dpr;
    const spr = PALETTE.flatMap((c) => [sprite(c, 5), sprite(c, 8)]);
    const OUT = 12, IN = 8;
    let raf = 0;
    const leaf = (x: number, y: number, a: number, s: number) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(a);
      ctx.fillStyle = "#5f9a4a";
      ctx.beginPath(); ctx.ellipse(0, 0, s * 0.5, s * 0.2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    };
    const draw = (now: number) => {
      const t = now / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, L, L);
      ctx.shadowColor = "rgba(70,40,10,0.35)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2;
      const cx = L / 2, cy = L / 2;

      // outer ring — clockwise
      for (let i = 0; i < OUT; i++) {
        const a = (i / OUT) * Math.PI * 2 + t * 0.9;
        const wave = 0.5 + 0.5 * Math.sin(t * 4 - (i / OUT) * Math.PI * 2);   // pulse chasing around the ring
        // leaves between blooms
        const la = a + Math.PI / OUT;
        leaf(cx + Math.cos(la) * 152, cy + Math.sin(la) * 152, la + Math.PI / 2, 40);
        const s = 52 + 36 * wave;
        ctx.save();
        ctx.globalAlpha = 0.6 + 0.4 * wave;
        ctx.translate(cx + Math.cos(a) * 152, cy + Math.sin(a) * 152);
        ctx.rotate(a * 2 + i);
        ctx.drawImage(spr[(i * 3) % spr.length], -s / 2, -s / 2, s, s);
        ctx.restore();
      }
      // inner ring — counter-clockwise
      for (let i = 0; i < IN; i++) {
        const a = (i / IN) * Math.PI * 2 - t * 1.4;
        const wave = 0.5 + 0.5 * Math.sin(t * 4.6 + (i / IN) * Math.PI * 2);
        const s = 36 + 24 * wave;
        ctx.save();
        ctx.globalAlpha = 0.65 + 0.35 * wave;
        ctx.translate(cx + Math.cos(a) * 88, cy + Math.sin(a) * 88);
        ctx.rotate(-a * 2 + i);
        ctx.drawImage(spr[(i * 2 + 1) % spr.length], -s / 2, -s / 2, s, s);
        ctx.restore();
      }
      // centre blossom — slowly breathing
      const cs = 62 + 8 * Math.sin(t * 2);
      ctx.save();
      ctx.translate(cx, cy); ctx.rotate(t * 0.5);
      ctx.drawImage(spr[1], -cs / 2, -cs / 2, cs, cs);
      ctx.restore();
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return <canvas ref={ref} className={className} style={{ width: "100%", aspectRatio: "1 / 1" }} aria-label="Loading" role="img" />;
}
