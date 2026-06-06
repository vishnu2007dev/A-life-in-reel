"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export default function Chapter03() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef    = useRef<HTMLDivElement>(null);
  const rightRef   = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const quoteRef   = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Pin the section so it sticks for a beat while user scrolls
    ScrollTrigger.create({
      trigger: sectionRef.current,
      pin: true,
      start: "top top",
      end: "+=80%",
      scrub: false,
    });

    // Entrance animation fires once when section reaches viewport
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        once: true,
      },
      defaults: { ease: "power3.out" },
    });

    tl.from(leftRef.current,    { x: -50, opacity: 0, duration: 0.8 })
      .from(dividerRef.current, { scaleY: 0, opacity: 0, duration: 0.5, transformOrigin: "top center" }, "-=0.4")
      .from(rightRef.current,   { x:  50, opacity: 0, duration: 0.8 }, "-=0.5")
      .from(quoteRef.current,   { y: 24,  opacity: 0, duration: 0.6 }, "-=0.2");

    // Subtle float on the rocket SVG
    gsap.to("#ch03-rocket", {
      y: -10,
      duration: 3,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });

    // Subtle pulse on camera SVG
    gsap.to("#ch03-camera", {
      scale: 1.03,
      duration: 2.5,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      transformOrigin: "center center",
    });
  }, { scope: sectionRef });

  return (
    <section
      id="chapter-03"
      ref={sectionRef}
      className="relative h-screen bg-background overflow-hidden"
    >
      {/* ── Rocket — far left edge ── */}
      <svg
        id="ch03-rocket"
        viewBox="0 0 160 260"
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-24 md:w-32 opacity-[0.12] pointer-events-none select-none"
        fill="none"
        aria-hidden
      >
        <path d="M80 10 C55 10 38 50 38 100 L38 180 L80 200 L122 180 L122 100 C122 50 105 10 80 10Z" stroke="white" strokeWidth="1.5" />
        <path d="M80 10 C70 10 60 30 58 55 L102 55 C100 30 90 10 80 10Z" stroke="white" strokeWidth="1.5" />
        <circle cx="80" cy="95" r="14" stroke="white" strokeWidth="1.5" />
        <circle cx="80" cy="95" r="7" stroke="white" strokeWidth="1" />
        <path d="M38 155 L10 190 L38 180Z" stroke="white" strokeWidth="1.5" />
        <path d="M122 155 L150 190 L122 180Z" stroke="white" strokeWidth="1.5" />
        <path d="M55 200 Q60 230 80 250 Q100 230 105 200" stroke="white" strokeWidth="1" strokeDasharray="3 3" />
        <path d="M65 200 Q70 220 80 235 Q90 220 95 200" stroke="white" strokeWidth="0.8" />
      </svg>

      {/* ── Camera — far right edge ── */}
      <svg
        id="ch03-camera"
        viewBox="0 0 220 180"
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-28 md:w-40 opacity-[0.13] pointer-events-none select-none"
        fill="none"
        aria-hidden
      >
        <rect x="20" y="55" width="180" height="110" rx="10" stroke="#C9A96E" strokeWidth="1.5" />
        <rect x="70" y="35" width="60" height="25" rx="5" stroke="#C9A96E" strokeWidth="1.5" />
        <circle cx="110" cy="112" r="38" stroke="#C9A96E" strokeWidth="1.5" />
        <circle cx="110" cy="112" r="26" stroke="#C9A96E" strokeWidth="1" />
        <circle cx="110" cy="112" r="14" stroke="#C9A96E" strokeWidth="1" />
        <circle cx="100" cy="102" r="4" stroke="#C9A96E" strokeWidth="0.8" />
        <circle cx="165" cy="68" r="7" stroke="#C9A96E" strokeWidth="1.2" />
        <rect x="85" y="30" width="30" height="6" rx="2" stroke="#C9A96E" strokeWidth="1" />
        <circle cx="38" cy="80" r="4" stroke="#C9A96E" strokeWidth="1" />
        <circle cx="38" cy="95" r="4" stroke="#C9A96E" strokeWidth="1" />
      </svg>

      {/* Watermark */}
      <p
        className="absolute select-none pointer-events-none font-playfair font-bold text-white/[0.018] whitespace-nowrap"
        style={{ fontSize: "17vw", top: "50%", left: "50%", transform: "translate(-50%,-50%)" }}
      >
        THE CHOICE
      </p>

      <div className="relative z-10 h-full max-w-5xl mx-auto px-6 md:px-10 flex flex-col pt-[8vh] pb-[6vh] md:pt-[10vh] md:pb-[8vh]">

      {/* Chapter label */}
      <p className="font-inter text-[10px] tracking-[0.6em] uppercase text-cinema-gray/35 text-center shrink-0">
        Chapter 03 · The Choice
      </p>

      {/* Side-by-side */}
      <div className="relative flex-1 flex items-center w-full max-w-4xl mx-auto min-h-0">

        {/* LEFT — ISRO */}
        <div
          ref={leftRef}
          className="flex-1 flex flex-col justify-center pr-10 md:pr-16 text-right"
        >
          <p className="font-mono text-[8px] tracking-[0.55em] uppercase text-cinema-gray/30 mb-3">
            The Offer
          </p>

          <h2 className="font-playfair text-5xl md:text-6xl font-light text-paper/35 tracking-widest relative inline-block ml-auto">
            ISRO
            <span className="absolute left-0 right-0 top-1/2 h-[1.5px] bg-paper/20 -translate-y-1/2" />
          </h2>

          <p className="font-inter text-[9px] tracking-widest uppercase text-cinema-gray/22 mt-1 mb-5">
            Indian Space Research Organisation
          </p>

          <p className="font-inter text-cinema-gray/50 text-sm leading-relaxed">
            A government offer — a cameraman's post to document rocket launches and satellite missions.
          </p>
          <p className="font-inter text-cinema-gray/32 text-sm leading-relaxed mt-3">
            Stability. Security. A pension. A career of national importance.
          </p>

          <p className="font-mono text-[7px] tracking-[0.4em] uppercase text-cinema-gray/18 mt-6">
            Rockets · Science · Certainty
          </p>
        </div>

        {/* DIVIDER */}
        <div
          ref={dividerRef}
          className="flex flex-col items-center gap-3 px-6 shrink-0"
        >
          <span className="flex-1 w-px bg-white/8 block" />
          <span className="font-playfair italic text-cinema-gray/25 text-base">or</span>
          <span className="flex-1 w-px bg-white/8 block" />
        </div>

        {/* RIGHT — Cinema */}
        <div
          ref={rightRef}
          className="flex-1 flex flex-col justify-center pl-10 md:pl-16 text-left relative"
        >
          {/* Gold glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse at 30% 50%, rgba(201,169,110,0.09) 0%, transparent 65%)" }}
          />

          <p className="font-mono text-[8px] tracking-[0.55em] uppercase text-gold/45 mb-3 relative z-10">
            The Calling
          </p>

          <h2 className="font-playfair text-5xl md:text-6xl font-bold text-gold tracking-wide relative z-10">
            Cinema
          </h2>

          <p className="font-inter text-[9px] tracking-widest uppercase text-gold/28 mt-1 mb-5 relative z-10">
            Telugu Film Industry
          </p>

          <p className="font-inter text-paper/70 text-sm leading-relaxed relative z-10">
            No guarantee. No safety net. Only the certainty of passion — and a camera that could capture not rockets, but the human soul.
          </p>
          <p className="font-inter text-paper/42 text-sm leading-relaxed mt-3 relative z-10">
            Stories. Characters. Emotions. A whole world to be made.
          </p>

          <p className="font-mono text-[7px] tracking-[0.4em] uppercase text-gold/28 mt-6 relative z-10">
            Stories · People · Life
          </p>
        </div>
      </div>

      {/* Quote */}
      <div
        ref={quoteRef}
        className="relative text-center border-t border-white/6 pt-7 md:pt-8 max-w-xl w-full mx-auto shrink-0"
      >
        <p className="font-playfair italic text-paper/72 text-lg md:text-xl leading-relaxed">
          "He could have filmed rockets.
          <br />
          He chose to film life."
        </p>
        <div className="mt-5 flex items-center justify-center gap-4">
          <span className="block w-10 h-px bg-gold/45" />
          <p className="font-inter text-gold/65 text-[9px] tracking-[0.5em] uppercase">
            He chose cinema.
          </p>
          <span className="block w-10 h-px bg-gold/45" />
        </div>
      </div>

      </div>
    </section>
  );
}
