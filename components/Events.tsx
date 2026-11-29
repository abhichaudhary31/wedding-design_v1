"use client";
import Reveal from "./Reveal";
import ScrollDate from "./ScrollDate";

const EVENTS = [
  { hindi: "संगीत", big: "15", month: "FEBRUARY 2027", label: "SANGEET", note: "Monday · 12:30 PM onwards. An afternoon of dance, drama and Bollywood remixes." },
  { hindi: "मेहंदी", big: "15", month: "FEBRUARY 2027", label: "MEHNDI", note: "Monday · 6:00 PM onwards. Henna, hidden initials and festive songs." },
  { hindi: "हल्दी", big: "16", month: "FEBRUARY 2027", label: "HALDI", note: "Tuesday · 9:00 AM onwards. Golden hands, yellow laughter and a lot of turmeric." },
  { hindi: "गणेश पूजा · सुआल पथाई", big: "16", month: "FEBRUARY 2027", label: "GANESH PUJA", note: "Tuesday · 10:30 AM. Ganesh Puja and Suwal Pathai." },
  { hindi: "विवाह · ब्या", big: "16", month: "FEBRUARY 2027", label: "THE WEDDING", note: "Tuesday · Baraat Swagat at 7:00 PM, with the baraat welcomed at the venue." },
];

export default function Events() {
  return (
    <section className="relative pb-[10svh] pt-[6svh]">
      <Reveal className="mx-auto mb-10 max-w-md rounded-[2rem] border-2 border-[#d9a93a] bg-[#fff8e6]/92 px-6 py-7 text-center shadow-[inset_0_0_0_3px_#fff3d2,inset_0_0_0_5px_rgba(217,169,58,0.45),0_10px_24px_rgba(90,58,22,0.3)] backdrop-blur-sm">
        <p className="font-deva text-2xl text-[#9a6b1e]">शुभ आयोजन</p>
        <h2 className="font-script mt-1 py-2 text-6xl leading-[1.3] text-[#8a5a1a]">Celebrations</h2>
        <p className="text-sm italic text-[#6b4a2a]" style={{ fontFamily: "var(--font-cormorant), serif" }}>Pull each scroll down to reveal its date</p>
      </Reveal>
      <div className="mx-auto flex max-w-md flex-col gap-[6cqw] @2xl:max-w-lg">
        {EVENTS.map((e) => (
          <div key={e.label} style={{ containerType: "inline-size" }}>
            <Reveal y={40}>
              {/* each scroll sits in its own ornamental box */}
              <div className="relative rounded-[2rem] border-2 border-[#d9a93a] bg-gradient-to-b from-[#fffdf5]/95 to-[#f8e9c4]/95 px-[4cqw] pb-[5cqw] pt-[9cqw] shadow-[inset_0_0_0_3px_#fff3d2,inset_0_0_0_5px_rgba(217,169,58,0.45),0_10px_24px_rgba(90,58,22,0.3)] backdrop-blur-sm">
                {[["left-3 top-3"], ["right-3 top-3"], ["left-3 bottom-3"], ["right-3 bottom-3"]].map(([pos]) => (<span key={pos} className={`pointer-events-none absolute ${pos} text-[#d9a93a]`} style={{ fontSize: "4.2cqw", lineHeight: 1 }}>✿</span>))}
                <div className="pointer-events-none absolute inset-x-0 top-[2.6cqw] flex items-center justify-center gap-[2cqw]">
                  <span className="h-px w-[14cqw] bg-gradient-to-r from-transparent to-[#d9a93a]" />
                  <span className="font-deva text-[#9a6b1e]" style={{ fontSize: "4.6cqw" }}>{e.hindi}</span>
                  <span className="h-px w-[14cqw] bg-gradient-to-l from-transparent to-[#d9a93a]" />
                </div>
                <ScrollDate enabled content={{ ...e, hindi: "" }} unit={1.18} hint={`Pull to reveal the date`} />
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
