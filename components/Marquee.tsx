"use client";
export default function Marquee({ text }: { text: string }) {
  const row = Array.from({ length: 8 }).map((_, i) => (
    <span key={i} className="mx-6 whitespace-nowrap font-deva text-2xl text-gold-soft">
      {text} <span className="text-marigold">✿</span>
    </span>
  ));
  return (
    <div className="overflow-hidden border-y border-gold/30 bg-black/20 py-4">
      <div className="marquee flex w-max">{row}{row}</div>
    </div>
  );
}
