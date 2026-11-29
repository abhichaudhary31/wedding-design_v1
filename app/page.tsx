"use client";
import { motion, useMotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import AmbientLife from "@/components/AmbientLife";
import Countdown from "@/components/Countdown";
import EventFrames from "@/components/EventFrames";
import HeartWindow from "@/components/HeartWindow";
import EnterGate from "@/components/EnterGate";
import Intro from "@/components/Intro";
import MeadowEdge from "@/components/MeadowEdge";
import MusicPlayer from "@/components/MusicPlayer";
import Reveal from "@/components/Reveal";
// "Our Story" timeline is switched off for now (see SHOW_STORY). To bring it back, set SHOW_STORY = true and uncomment these imports
// and the two <Story /> / <StoryBackground /> lines below.
// import Story from "@/components/Story";
// import StoryBackground from "@/components/StoryBackground";
const SHOW_STORY = false;
import WorldBackground from "@/components/WorldBackground";

const card = "mx-auto max-w-md rounded-[2rem] border-2 border-[#d9a93a] bg-[#fff8e6]/92 px-5 py-8 text-center shadow-[inset_0_0_0_3px_#fff3d2,0_10px_24px_rgba(90,58,22,0.3)] backdrop-blur-sm";

export default function Home() {
  const [ready, setReady] = useState(false);
  const [entered, setEntered] = useState(false);   // the cover has been tapped: music starts and the opening begins
  const [story, setStory] = useState(false);
  const storyEnter = useMotionValue(0);   // 0 → 1 as the story approaches
  const storyLeave = useMotionValue(0);   // 0 → 1 as the story passes
  const night = useMotionValue(0);        // 0 → 1: the village turns from morning to night on the way to the story
  const storyP = useMotionValue(0);   // 0 → 1 as the Our Story section scrolls into view; drives the blend
  const storyRef = useRef<HTMLDivElement>(null);

  // the night theme belongs to the Our Story section only: it blends in as the story begins and back out as it ends
  useEffect(() => {
    let raf = 0;
    const check = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = storyRef.current;
        if (!el) return;
        const vh = window.innerHeight, r = el.getBoundingClientRect();
        const clamp = (x: number) => Math.max(0, Math.min(1, x));
        const enter = clamp((vh * 1.2 - r.top) / (vh * 0.95));      // the night comes in as the story section nears the screen…
        const leave = clamp((vh * 0.85 - r.bottom) / (vh * 0.8));   // …and drains away once the story has ended
        const v = enter * (1 - leave);
        night.set(clamp((vh * 2.2 - r.top) / (vh * 1.4)));
        if (SHOW_STORY) { storyEnter.set(enter); storyLeave.set(leave); storyP.set(v); setStory(v > 0.5); }
      });
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", check); window.removeEventListener("resize", check); };
  }, [storyP, storyEnter, storyLeave, night]);

  return (
    <main className="app-shell @container relative min-h-screen">
      <MusicPlayer storyEnter={storyEnter} storyLeave={storyLeave} storyP={storyP} />
      <WorldBackground night={night} />
      {/* SHOW_STORY && <StoryBackground p={storyP} /> */}
      <AmbientLife night={night} />
      <MeadowEdge show={ready && !story} />
      <EnterGate open={entered} onEnter={() => setEntered(true)} />
      {entered && <Intro onReady={() => setReady(true)} storyP={storyP} />}

      <div className="relative z-10" style={{ paddingInline: "calc(min(5.2cqw, 26px) + 16px)" }}>
        {/* the opening frame (Ganesh ji, the names and the scroll) lives in this first screen */}
        <section className="relative" style={{ height: "114svh" }}>
        </section>

        {/* the functions: one illustrated frame each, dissolving into one another */}
        <EventFrames />

        {/* COUNTDOWN */}
        <section className="relative pb-[10svh] pt-[3svh]">
          <Reveal className={card}>
            <h2 className="font-script mt-1 py-2 text-5xl leading-[1.3] text-[#8a5a1a]">Counting down to our wedding</h2>
            <div className="mt-5"><Countdown /></div>
          </Reveal>
          <Reveal className="mt-12"><HeartWindow /></Reveal>
        </section>

        {/* the anchor that drives the morning-to-evening village; the Our Story timeline itself is switched off for now */}
        <div ref={storyRef}>{/* SHOW_STORY && <Story /> */}</div>

        {/* CLOSING */}
        <section className="relative pb-[22svh] pt-[8svh]">
          <Reveal className={card}>
            <p className="font-deva text-2xl text-[#9a6b1e]">आपकी उपस्थिति ही हमारे लिए आशीर्वाद है।</p>
            <h2 className="font-script mt-2 py-3 text-5xl leading-[1.3] text-[#8a5a1a]">Looking forward to welcome you</h2>
            <div className="-mx-2 mt-3 whitespace-nowrap leading-snug text-[#4a3216]" style={{ fontSize: "clamp(12px, 3.6cqw, 18px)" }}>
              <p>Mrs. Radha and Mr. Prakash Chandra Kandpal</p>
              <p className="mt-2">Mrs. Hema and Mr. Ramesh Chandra Kandpal</p>
              <p className="mt-2">Somya Kandpal and Anvesh Seelam</p>
              <p className="mt-2">Sanjana, Divyanshu, Gaurav</p>
              <p className="mt-2">Mahalakshmi</p>
            </div>
          </Reveal>
        </section>
      </div>
    </main>
  );
}
