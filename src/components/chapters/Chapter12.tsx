"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import TrueFocus from "@/components/reactbits/TrueFocus";
import { CH12 } from "@/data/story";

export default function Chapter12() {
  const sectionRef  = useRef<HTMLElement>(null);
  const headerRef   = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const textRef     = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const section  = sectionRef.current;
    const header   = headerRef.current;
    const portrait = portraitRef.current;
    const text     = textRef.current;
    if (!section || !header || !portrait || !text) return;

    const scrollEnd = "+=120%";

    ScrollTrigger.create({
      trigger: section,
      pin: true,
      start: "top top",
      end: scrollEnd,
    });

    const lines = text.querySelectorAll<HTMLElement>(".ch11-line");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: scrollEnd,
        scrub: 1.4,
      },
    });

    tl.from(header, { opacity: 0, y: 24, ease: "power2.out", duration: 0.22 }, 0)
      .from(portrait, { opacity: 0, x: -44, scale: 0.96, ease: "power2.out", duration: 0.35 }, 0.1)
      .from(text, { opacity: 0, x: 40, ease: "power2.out", duration: 0.3 }, 0.2)
      .from(lines, { opacity: 0, y: 18, filter: "blur(6px)", stagger: 0.08, ease: "power2.out", duration: 0.25 }, 0.35);
  }, { scope: sectionRef });

  return (
    <section
      id="chapter-11"
      ref={sectionRef}
      className="relative h-screen overflow-hidden bg-cinema-black chapter-section"
    >
      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 md:px-10 lg:px-14 flex flex-col pt-10 pb-8 md:pt-11 md:pb-9">

        <header ref={headerRef} className="shrink-0 mb-4 md:mb-5">
          <p className="font-inter text-[9px] tracking-[0.55em] uppercase text-gold/50">
            Chapter 11 · Legacy
          </p>
        </header>

        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-8 items-stretch">
          <div
            ref={portraitRef}
            className="relative min-h-[42vh] lg:min-h-0 h-full rounded-sm border border-gold/15 bg-cinema-mid/60 overflow-hidden"
          >
            <span className="absolute top-0 left-0 w-3 h-3 border-t border-l border-gold/45 z-10 pointer-events-none" />
            <span className="absolute top-0 right-0 w-3 h-3 border-t border-r border-gold/45 z-10 pointer-events-none" />
            <span className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-gold/45 z-10 pointer-events-none" />
            <span className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-gold/45 z-10 pointer-events-none" />

            <Image
              src="/portraits/thoughtful-portrait.jpg"
              alt="Inampudi Arjuna Rao"
              fill
              priority
              className="object-contain p-2 md:p-3"
              sizes="(max-width: 1024px) 90vw, 42vw"
            />
          </div>

          <div
            ref={textRef}
            className="flex flex-col justify-center text-center lg:text-left min-h-0 py-2 lg:py-0"
          >
            <div className="ch11-line">
              <TrueFocus
                words={CH12.roles}
                duration={1.1}
                pause={0.35}
                blurAmount={8}
                loop={false}
                className="flex-wrap justify-center lg:justify-start gap-x-3 gap-y-1.5 md:gap-x-4 md:gap-y-2"
                wordClassName="text-base md:text-xl lg:text-2xl"
              />
            </div>

            <div className="ch11-line mt-5 md:mt-6 flex items-center justify-center lg:justify-start gap-4">
              <span className="block w-10 md:w-12 h-px bg-gold/40" />
              <span className="block w-1.5 h-1.5 rounded-full bg-gold/60" />
              <span className="block w-10 md:w-12 h-px bg-gold/40" />
            </div>

            <p className="ch11-line mt-4 md:mt-5 font-playfair italic text-gold text-lg md:text-xl lg:text-2xl leading-snug">
              {CH12.finalLine}
            </p>
            <p className="ch11-line mt-2 font-inter text-paper/55 text-xs md:text-sm leading-relaxed">
              {CH12.tagline}
            </p>
            <p className="ch11-line mt-2 font-inter text-cinema-gray/35 text-[10px] tracking-[0.35em] uppercase">
              {CH12.dates}
            </p>

            <div className="ch11-line mt-6 md:mt-8 flex justify-center lg:justify-start">
              <Link
                href="/comments"
                className="inline-flex items-center gap-2 rounded-sm border border-gold/35 bg-gold/5 px-5 py-2.5 font-inter text-[10px] tracking-[0.35em] uppercase text-gold/90 hover:bg-gold/15 hover:border-gold/55 transition-colors"
              >
                Share a memory
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
