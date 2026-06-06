"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import ChapterMarker from "@/components/layout/ChapterMarker";
import BlurText from "@/components/reactbits/BlurText";
import Particles from "@/components/reactbits/Particles";
import { CH01 } from "@/data/story";

export default function Chapter01() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    if (!section || !bg) return;

    ScrollTrigger.create({
      trigger: section,
      pin: true,
      start: "top top",
      end: "+=200%",
      scrub: 1.5,
    });

    // Slow parallax zoom out
    gsap.fromTo(
      bg,
      { scale: 1.1 },
      {
        scale: 1.0,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=200%",
          scrub: true,
        },
      }
    );

    // Fade content out near the end of the pin
    gsap.to(contentRef.current, {
      opacity: 0,
      y: -30,
      ease: "power2.in",
      scrollTrigger: {
        trigger: section,
        start: "+=160%",
        end: "+=200%",
        scrub: 1,
      },
    });
  }, { scope: sectionRef });

  return (
    <section
      id="chapter-01"
      ref={sectionRef}
      className="relative h-screen overflow-hidden bg-background chapter-section"
    >
      {/* Background image — heavily darkened so it reads as atmosphere */}
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        <Image
          src="/images/village-scene.jpg"
          alt="A boy walking to Sri Satyanarayana Talkies at sunset"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        {/* Strong uniform dark layer — makes it a background, not a hero */}
        <div className="absolute inset-0 bg-background/55" />
        {/* Bottom gradient for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      </div>

      {/* Subtle floating dust motes only */}
      <Particles count={30} color="#C9A96E" speed={0.2} className="z-10" />

      {/* Content — locked to the bottom third of the screen */}
      <div
        ref={contentRef}
        className="absolute left-0 right-0 z-20 pl-12 md:pl-20 pr-8"
        style={{ bottom: "12vh" }}
      >
        <ChapterMarker number="01" className="max-w-xs" />

        <h1 className="font-playfair text-5xl md:text-6xl lg:text-7xl text-paper leading-[1.1] tracking-tight max-w-2xl mt-3">
          <BlurText
            text="The Boy Who Loved Movies"
            stagger={0.04}
            delay={0.05}
            blur={12}
            duration={0.9}
          />
        </h1>

        <div className="mt-4 flex items-center gap-3">
          <span className="block w-8 h-px bg-gold" />
          <span className="block w-1 h-1 rounded-full bg-gold" />
        </div>

        <div className="mt-4 space-y-1 max-w-sm">
          {CH01.lines.map((line, i) => (
            <BlurText
              key={i}
              text={line}
              delay={0.6 + i * 0.12}
              stagger={0.02}
              blur={5}
              duration={0.6}
              className="block font-inter text-sm md:text-base text-paper/65 leading-relaxed"
            />
          ))}
        </div>

        <p className="mt-5 font-playfair italic text-gold/60 text-base md:text-lg max-w-md">
          <BlurText
            text={`"${CH01.pullQuote}"`}
            delay={1.4}
            stagger={0.03}
            blur={7}
            duration={0.7}
          />
        </p>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-36 bg-gradient-to-t from-background to-transparent z-30 pointer-events-none" />
    </section>
  );
}
