"use client";
import { motion, useTransform, type MotionValue } from "framer-motion";

// An ornate border as a 3x3 SVG used with border-image (corners + repeating edge tiles).
// "aipan": matches the save-the-date picture — deep leather brown, gold rules, cream motifs and crimson jewels.
// "night": the story pages — deep indigo and gold with crimson jewels and a pink lotus in each corner.
const T = 40;
type Pal = { base: string; baseCorner: string; motif: string; gold: string; jewel: string; heart: string };
const PALS: Record<"aipan" | "night", Pal> = {
  aipan: { base: "#4a1d0d", baseCorner: "#33130a", motif: "#f1d9a8", gold: "#d9a93a", jewel: "#b3121c", heart: "#b3121c" },
  night: { base: "#1b2260", baseCorner: "#10154a", motif: "#ffe9a8", gold: "#ffc83d", jewel: "#d4141c", heart: "#ff7aa8" },
};

function build(c: Pal) {
  const edge = (x: number, y: number) => `
  <g transform="translate(${x} ${y})">
    <rect width="${T}" height="${T}" fill="${c.base}"/><rect width="${T}" height="${T}" fill="url(#gl)"/>
    <rect x="0" y="3" width="${T}" height="1.4" fill="${c.gold}"/><rect x="0" y="35.6" width="${T}" height="1.4" fill="${c.gold}"/>
    <path d="M20 9 L29 20 L20 31 L11 20Z" fill="none" stroke="${c.motif}" stroke-width="1.8"/>
    <path d="M20 14 L25 20 L20 26 L15 20Z" fill="${c.jewel === c.gold ? c.motif : c.jewel}"/>
    <circle cx="4" cy="20" r="1.9" fill="${c.motif}"/><circle cx="36" cy="20" r="1.9" fill="${c.motif}"/>
    <circle cx="20" cy="6.2" r="1.2" fill="${c.motif}"/><circle cx="20" cy="33.8" r="1.2" fill="${c.motif}"/>
  </g>`;
  const corner = (x: number, y: number) => `
  <g transform="translate(${x} ${y})">
    <rect width="${T}" height="${T}" fill="${c.baseCorner}"/><rect width="${T}" height="${T}" fill="url(#gl)"/>
    <rect x="2.5" y="2.5" width="35" height="35" fill="none" stroke="${c.gold}" stroke-width="1.6"/>
    <rect x="6" y="6" width="28" height="28" fill="none" stroke="${c.motif}" stroke-width="0.8" stroke-dasharray="2 2"/>
    ${Array.from({ length: 8 }, (_, i) => `<ellipse cx="20" cy="11.5" rx="3.3" ry="7.4" fill="${c.motif}" stroke="${c.gold}" stroke-width="0.6" transform="rotate(${i * 45} 20 20)"/>`).join("")}
    <circle cx="20" cy="20" r="5.2" fill="${c.gold}"/><circle cx="20" cy="20" r="2.4" fill="${c.heart}"/>
  </g>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${T * 3}" height="${T * 3}" viewBox="0 0 ${T * 3} ${T * 3}">
  <defs><linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity="0.1"/><stop offset="1" stop-color="#000000" stop-opacity="0.22"/></linearGradient></defs>
  ${corner(0, 0)}${corner(T * 2, 0)}${corner(0, T * 2)}${corner(T * 2, T * 2)}
  ${edge(T, 0)}${edge(T, T * 2)}${edge(0, T)}${edge(T * 2, T)}
</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
const URI = { aipan: build(PALS.aipan), night: build(PALS.night) };

function Ring({ kind }: { kind: "aipan" | "night" }) {
  return <div className="absolute inset-0" style={{ borderStyle: "solid", borderWidth: "min(5.2cqw, 26px)", borderImage: `url("${URI[kind]}") ${T} / min(5.2cqw, 26px) round`, boxShadow: `inset 0 0 0 1.5px ${kind === "aipan" ? "rgba(217,169,58,0.95)" : "rgba(255,214,90,0.95)"}, inset 0 0 2.4cqw rgba(60,20,5,0.45)` }} />;
}

export default function FrameBorder({ show, storyP }: { show: boolean; storyP: MotionValue<number> }) {
  const nightOpacity = useTransform(storyP, (v) => v * v * (3 - 2 * v));   // same easing as the background, so they blend together
  return (
    // fixed to the screen even after the opening has become part of the scrolling page
    <div className="fixed-shell pointer-events-none z-[55]" aria-hidden>
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0, scale: 1.04 }}
        animate={show ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.04 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
      >
        <Ring kind="aipan" />
        {/* the indigo-and-gold border fades in over it as the night picture comes in */}
        <motion.div className="absolute inset-0" style={{ opacity: nightOpacity }}>
          <Ring kind="night" />
        </motion.div>
      </motion.div>
    </div>
  );
}
