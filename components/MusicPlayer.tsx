"use client";
import { useMotionValueEvent, type MotionValue } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

const BASE = 0.7;   // full volume

// Two soundtracks. Track 1 plays through the opening and fades out as the story begins; track 2 fades in with
// the story and plays until the story has fully passed (the fade-out starts when the last story card is
// leaving, which leaves a little margin to keep scrolling). A speaker button mutes everything.
export default function MusicPlayer({ storyEnter, storyLeave, storyP }: { storyEnter: MotionValue<number>; storyLeave: MotionValue<number>; storyP: MotionValue<number> }) {
  const a1 = useRef<HTMLAudioElement>(null);
  const a2 = useRef<HTMLAudioElement>(null);
  const [muted, setMuted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [done, setDone] = useState(false);
  const mutedRef = useRef(false);
  const playingRef = useRef(false);
  useEffect(() => { mutedRef.current = muted; }, [muted]);

  const sync = useCallback(() => {
    const e = storyEnter.get(), l = storyLeave.get(), v = storyP.get();
    const g1 = Math.max(0, 1 - e / 0.55);                    // opening track: out as the story begins
    const g2 = l >= 0.98 ? 0 : Math.min(1, v / 0.5);          // story track: in with the story, out as it ends
    setDone(l >= 0.98);
    ([[a1.current, g1], [a2.current, g2]] as const).forEach(([a, g]) => {
      if (!a) return;
      a.volume = mutedRef.current ? 0 : BASE * g;
      if (g <= 0) { if (!a.paused) a.pause(); }
      else if (a.paused && playingRef.current && !document.hidden) a.play().catch(() => {});
    });
  }, [storyEnter, storyLeave, storyP]);

  const start = useCallback(() => {
    const a = a1.current, b = a2.current;
    if (!a) return;
    playingRef.current = true; setPlaying(true);
    sync();
    a.play().catch(() => { playingRef.current = false; setPlaying(false); });
    // unlock the story track too, so it can start by itself later without a tap
    if (b && b.paused) { b.muted = true; b.play().then(() => { b.pause(); b.muted = false; b.currentTime = 0; sync(); }).catch(() => {}); }
  }, [sync]);

  useEffect(() => {
    start();                                      // works where the browser allows autoplay
    const go = () => { if (!playingRef.current) start(); };
    const evs = ["pointerdown", "touchstart", "keydown", "click"] as const;
    evs.forEach((e) => window.addEventListener(e, go, { passive: true }));
    return () => evs.forEach((e) => window.removeEventListener(e, go));
  }, [start]);

  useEffect(() => { sync(); }, [muted, sync]);
  useMotionValueEvent(storyP, "change", sync);
  useMotionValueEvent(storyEnter, "change", sync);
  useMotionValueEvent(storyLeave, "change", sync);

  useEffect(() => {
    const vis = () => { if (document.hidden) { a1.current?.pause(); a2.current?.pause(); } else sync(); };
    document.addEventListener("visibilitychange", vis);
    return () => document.removeEventListener("visibilitychange", vis);
  }, [sync]);

  return (
    <>
      <audio ref={a1} src="/intro/music.mp3" loop preload="auto" />
      <audio ref={a2} src="/intro/story-music.mp3" loop preload="auto" />
      {!done && (
        <button
          onClick={(e) => { e.stopPropagation(); setMuted((m) => !m); if (!playingRef.current) start(); }}
          aria-label={muted ? "Turn the music on" : "Turn the music off"}
          className="fixed z-[60] flex h-10 w-10 items-center justify-center rounded-full border border-[#f2c75c]/80 bg-[#2a1608]/70 text-[#ffe9a8] shadow-lg backdrop-blur"
          style={{ top: "max(env(safe-area-inset-top), 8px)", right: "max(calc(50% - var(--shell-w) / 2 + 34px), 34px)" }}
        >
          {muted || !playing ? (
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5Z" /><path d="m16 9 5 6M21 9l-5 6" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5Z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /></svg>
          )}
        </button>
      )}
    </>
  );
}
