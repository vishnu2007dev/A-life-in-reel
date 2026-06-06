"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { CH11 } from "@/data/story";

export default function Chapter11() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef  = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const section = sectionRef.current;
    const header  = headerRef.current;
    const content = contentRef.current;
    if (!section || !header || !content) return;

    const scrollEnd = "+=110%";

    ScrollTrigger.create({
      trigger: section,
      pin: true,
      start: "top top",
      end: scrollEnd,
    });

    const photo = content.querySelector<HTMLElement>(".ch10-photo");
    const blocks = content.querySelectorAll<HTMLElement>(".ch10-block");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: scrollEnd,
        scrub: 1.2,
      },
    });

    tl.from(header, { opacity: 0, y: 28, ease: "power2.out", duration: 0.25 }, 0)
      .from(content, { opacity: 0, scale: 0.98, ease: "power2.out", duration: 0.2 }, 0.05)
      .from(photo, { opacity: 0, x: -40, ease: "power2.out", duration: 0.32 }, 0.12)
      .from(blocks, { opacity: 0, x: 32, y: 12, stagger: 0.1, ease: "power2.out", duration: 0.28 }, 0.22);
  }, { scope: sectionRef });

  return (
    <section
      id="chapter-10"
      ref={sectionRef}
      className="relative h-screen overflow-hidden bg-background chapter-section"
    >
      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 md:px-10 lg:px-14 flex flex-col pt-10 pb-8 md:pt-11 md:pb-9">

        <header ref={headerRef} className="shrink-0 mb-4 md:mb-5">
          <p className="font-inter text-[9px] tracking-[0.55em] uppercase text-gold/45 mb-1.5">
            Chapter 10
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl text-paper tracking-tight">
            The Critic
          </h2>
          <div className="mt-2.5 flex items-center gap-3">
            <span className="block w-8 h-px bg-gold/50" />
            <p className="font-inter text-gold/55 text-[9px] tracking-[0.32em] uppercase">
              {CH11.award} · {CH11.year}
            </p>
          </div>
        </header>

        <div
          ref={contentRef}
          className="flex-1 min-h-0 rounded-sm border border-gold/18 bg-cinema-black/30 overflow-hidden grid grid-cols-1 lg:grid-cols-2"
        >
          <div className="ch10-photo relative min-h-[220px] lg:min-h-0 h-full bg-cinema-mid border-b lg:border-b-0 lg:border-r border-gold/10">
            <span className="absolute top-0 left-0 w-3 h-3 border-t border-l border-gold/45 z-10 pointer-events-none" />
            <span className="absolute top-0 right-0 w-3 h-3 border-t border-r border-gold/45 z-10 pointer-events-none" />
            <span className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-gold/45 z-10 pointer-events-none" />
            <span className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-gold/45 z-10 pointer-events-none" />

            <Image
              src="/awards/nandi-award.jpg"
              alt="Nandi Award ceremony"
              fill
              className="object-contain p-3 md:p-4"
              sizes="(max-width: 1024px) 90vw, 45vw"
            />
          </div>

          <div className="flex flex-col min-h-0 overflow-hidden">
            <div className="ch10-block px-5 md:px-6 py-4 md:py-5 border-b border-gold/10 shrink-0">
              <p className="font-inter text-[8px] md:text-[9px] tracking-[0.4em] uppercase text-gold/50 mb-2">
                Recognition
              </p>
              <h3 className="font-playfair text-2xl md:text-3xl text-gold leading-tight">
                {CH11.award}
              </h3>
              <p className="font-inter text-paper/55 text-[10px] md:text-xs tracking-[0.25em] uppercase mt-1.5">
                {CH11.category}
              </p>
              <p className="font-inter text-cinema-gray/55 text-[10px] md:text-[11px] mt-3 leading-relaxed">
                {CH11.juryNote}
              </p>
            </div>

            <div className="ch10-block px-5 md:px-6 py-4 border-b border-gold/10 shrink-0 bg-gold/[0.02]">
              <p className="font-playfair italic text-paper/72 text-sm md:text-[15px] leading-relaxed">
                &ldquo;{CH11.pullQuote}&rdquo;
              </p>
            </div>

            <div className="ch10-block flex-1 px-5 md:px-6 py-4 md:py-5 overflow-hidden">
              <p className="font-inter text-cinema-gray/65 text-[10px] md:text-[11px] leading-relaxed">
                {CH11.body}
              </p>
              <p className="font-inter text-cinema-gray/45 text-[9px] md:text-[10px] leading-relaxed mt-3 pt-3 border-t border-white/[0.06]">
                {CH11.secondAward}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
