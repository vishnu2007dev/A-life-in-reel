"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import FaultyTerminal from "@/components/reactbits/FaultyTerminal";
import LetterGlitch from "@/components/reactbits/LetterGlitch";
import DecryptedText from "@/components/reactbits/DecryptedText";
import CountUp from "@/components/reactbits/CountUp";
import { CH07 } from "@/data/story";

function StatValue({
  value,
  prefix,
  suffix,
}: {
  value: number;
  prefix: string;
  suffix: string;
}) {
  if (value >= 1000) {
    return (
      <span className="font-playfair text-3xl md:text-4xl text-gold tabular-nums">
        {prefix}
        {value}
        <span className="text-gold/70">{suffix}</span>
      </span>
    );
  }

  return (
    <span className="font-playfair text-3xl md:text-4xl text-gold tabular-nums">
      {prefix}
      <CountUp to={value} duration={2} delay={0.3} />
      <span className="text-gold/70">{suffix}</span>
    </span>
  );
}

export default function Chapter07() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    ScrollTrigger.create({
      trigger: section,
      pin: true,
      start: "top top",
      end: "+=80%",
    });

    gsap.from(content, {
      opacity: 0,
      y: 24,
      duration: 0.7,
      ease: "power2.out",
      scrollTrigger: { trigger: section, start: "top 75%", once: true },
    });
  }, { scope: sectionRef });

  return (
    <section
      id="chapter-07"
      ref={sectionRef}
      className="relative h-screen overflow-hidden bg-cinema-dark chapter-section"
    >
      <LetterGlitch cols={28} rows={12} opacity={0.05} speed={120} color="#A0A0A0" />
      <FaultyTerminal scanlineOpacity={0.04} flickerIntensity="subtle" />

      <div className="relative z-10 h-full max-w-6xl mx-auto px-6 md:px-10 lg:px-12 flex flex-col pt-10 pb-8 md:pt-12 md:pb-10">

        {/* Compact header — single chapter label */}
        <header className="shrink-0 text-center mb-5 md:mb-6">
          <p className="font-inter text-[9px] tracking-[0.55em] uppercase text-gold/45 mb-2">
            Chapter 07
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-[2.75rem] text-paper tracking-tight">
            The Encyclopedia of Cinema
          </h2>
          <p className="font-playfair italic text-gold/80 text-sm md:text-base mt-2">
            {CH07.intro}
          </p>
        </header>

        {/* Terminal + stats — one screen */}
        <div
          ref={contentRef}
          className="flex-1 grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] gap-5 md:gap-7 min-h-0"
        >
          {/* Terminal log */}
          <div className="flex flex-col min-h-0 border border-gold/15 rounded-sm bg-cinema-black/55 backdrop-blur-sm overflow-hidden shadow-[0_0_40px_rgba(201,168,76,0.04)]">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/6 bg-white/[0.02] shrink-0">
              <div className="w-2 h-2 rounded-full bg-red-800/70" />
              <div className="w-2 h-2 rounded-full bg-yellow-800/70" />
              <div className="w-2 h-2 rounded-full bg-green-800/70" />
              <span className="ml-2 font-mono text-[9px] text-cinema-gray/45 tracking-widest uppercase">
                cinema-db v1.0 — terminal
              </span>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 md:px-5 md:py-5 space-y-1.5 min-h-0">
              {CH07.terminalLines.map((line, i) => {
                const isLast = i === CH07.terminalLines.length - 1;

                return (
                  <p
                    key={line}
                    className="font-mono text-[11px] md:text-xs text-cinema-gray/75 leading-relaxed"
                  >
                    <span className="text-gold/55 mr-2 select-none">▶</span>
                    {i < 3 ? (
                      <DecryptedText
                        text={line}
                        cyclesPerChar={3}
                        speed={30}
                        trigger="mount"
                      />
                    ) : (
                      line
                    )}
                    {isLast && (
                      <span className="inline-block w-2 h-3.5 ml-1 bg-gold/60 align-middle animate-pulse" />
                    )}
                  </p>
                );
              })}
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-2 md:gap-2.5 content-center min-h-0">
            {CH07.stats.map((stat) => (
              <div
                key={stat.label}
                className="border border-white/6 rounded-sm bg-white/[0.02] px-3 py-3 md:px-4 md:py-4 hover:border-gold/20 transition-colors"
              >
                <StatValue
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
                <p className="font-inter text-cinema-gray/55 text-[8px] md:text-[9px] tracking-[0.12em] uppercase leading-snug mt-1.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <p className="shrink-0 text-center font-inter text-cinema-gray/35 text-[9px] tracking-[0.28em] uppercase mt-4 md:mt-5">
          All documented manually · Before the internet · Across five languages
        </p>
      </div>
    </section>
  );
}
