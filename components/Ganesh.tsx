"use client";

// Ganesh ji — the framed line-art, as in the invitation artwork. Size it with a height class.
export default function Ganesh({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/intro/ganesh-frame.webp" alt="Lord Ganesha" draggable={false} className={`aspect-[360/526] ${className}`} style={{ filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.35))" }} />
  );
}
