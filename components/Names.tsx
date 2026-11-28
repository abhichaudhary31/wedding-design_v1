"use client";
import { motion } from "framer-motion";

export function Word({ text, delay = 0, show = true }: { text: string; delay?: number; show?: boolean }) {
  return (
    <span className="inline-block whitespace-nowrap px-3 py-2" aria-label={text}>
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="gold-text inline-block px-[0.1em]" style={{ margin: "0 -0.06em" }}
          initial={{ opacity: 0, y: 50, rotateX: -90, filter: "blur(10px)" }}
          animate={show ? { opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" } : { opacity: 0, y: 50, rotateX: -90, filter: "blur(10px)" }}
          transition={{ delay: delay + i * 0.07, duration: 0.8, ease: "easeOut" }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

export default function Names({ delay = 0, size = "clamp(3rem, 12cqw, 6.5rem)" }: { delay?: number; size?: string }) {
  return (
    <h1 className="font-script flex flex-col items-center justify-center @2xl:flex-row @2xl:gap-4 drop-shadow-[0_4px_18px_rgba(0,20,30,0.55)]" style={{ fontSize: size, lineHeight: 1.3 }}>
      <Word text="Abhishek" delay={delay} />
      <motion.span className="gold-text block px-2" style={{ fontSize: "0.55em", lineHeight: 1.2 }} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: delay + 0.7, type: "spring", stiffness: 120 }}>
        &amp;
      </motion.span>
      <Word text="Stuti" delay={delay + 0.9} />
    </h1>
  );
}
