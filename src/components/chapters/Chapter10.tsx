"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { CH10 } from "@/data/story";

function ExhibitFrame({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure className="ch09-photo flex flex-col h-full min-w-0">
      <div className="relative flex-1 w-full min-h-[140px] md:min-h-[160px] overflow-hidden rounded-sm border border-gold/20 bg-cinema-mid/90">
        <span className="absolute top-0 left-0 w-3 h-3 border-t border-l border-gold/45 z-10 pointer-events-none" />
        <span className="absolute top-0 right-0 w-3 h-3 border-t border-r border-gold/45 z-10 pointer-events-none" />
        <span className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-gold/45 z-10 pointer-events-none" />
        <span className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-gold/45 z-10 pointer-events-none" />

        <Image
          src={src}
          alt={alt}
          fill
          className="object-contain p-2"
          sizes="(max-width: 1024px) 42vw, 22vw"
        />

        <figcaption className="absolute bottom-0 inset-x-0 px-2.5 py-2 bg-gradient-to-t from-cinema-black/90 via-cinema-black/50 to-transparent">
          <span className="font-inter text-[7px] md:text-[8px] tracking-[0.3em] uppercase text-gold/55 block truncate">
            {caption}
          </span>
        </figcaption>
      </div>
    </figure>
  );
}

export default function Chapter10() {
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

    const photos = content.querySelectorAll<HTMLElement>(".ch09-photo");
    const panel  = content.querySelector<HTMLElement>(".ch09-panel");
    const creds  = content.querySelectorAll<HTMLElement>(".ch09-cred");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: scrollEnd,
        scrub: 1.2,
      },
    });

    tl.from(header, { opacity: 0, y: 28, ease: "power2.out", duration: 0.25 }, 0)
      .from(photos, { opacity: 0, x: -36, scale: 0.97, stagger: 0.12, ease: "power2.out", duration: 0.3 }, 0.08)
      .from(panel, { opacity: 0, x: 36, ease: "power2.out", duration: 0.3 }, 0.18)
      .from(creds, { opacity: 0, y: 14, stagger: 0.06, ease: "power2.out", duration: 0.2 }, 0.32);
  }, { scope: sectionRef });

  return (
    <section
      id="chapter-09"
      ref={sectionRef}
      className="relative h-screen overflow-hidden bg-cinema-dark chapter-section"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 50% at 25% 55%, rgba(201,169,110,0.05) 0%, transparent 65%)",
        }}
      />

      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 md:px-10 lg:px-14 flex flex-col pt-10 pb-8 md:pt-11 md:pb-9">

        <header ref={headerRef} className="shrink-0 mb-4 md:mb-5">
          <p className="font-inter text-[9px] tracking-[0.55em] uppercase text-gold/45 mb-1.5">
            Chapter 09
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl text-paper tracking-tight">
            The President
          </h2>
          <div className="mt-2.5 flex items-center gap-3">
            <span className="block w-8 h-px bg-gold/50" />
            <p className="font-inter text-gold/55 text-[9px] tracking-[0.32em] uppercase">
              {CH10.terms} · Telugu Film Journalists Association
            </p>
          </div>
        </header>

        <div
          ref={contentRef}
          className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6 min-h-0 items-stretch"
        >
          <div className="grid grid-cols-2 gap-3 md:gap-4 h-full min-h-[200px] lg:min-h-0">
            <ExhibitFrame
              src="/awards/shawl-honor.jpg"
              alt="Shawl honor ceremony"
              caption="Shawl Honor Ceremony"
            />
            <ExhibitFrame
              src="/newspapers/journalists-association.jpg"
              alt="Telugu Film Journalists Association"
              caption="Journalists Association"
            />
          </div>

          <div className="ch09-panel flex flex-col h-full min-h-0 rounded-sm border border-gold/18 bg-cinema-black/40 overflow-hidden">
            <div className="px-4 md:px-5 py-4 md:py-5 border-b border-gold/10 shrink-0">
              <p className="font-playfair italic text-paper/78 text-sm md:text-[15px] leading-relaxed">
                {CH10.body}
              </p>
            </div>

            <div className="px-4 md:px-5 py-2 border-b border-gold/10 bg-gold/[0.03] shrink-0">
              <span className="font-inter text-[8px] md:text-[9px] tracking-[0.38em] uppercase text-gold/50">
                Roles & Memberships
              </span>
            </div>

            <ul className="flex-1 divide-y divide-white/[0.06] overflow-hidden">
              {CH10.credentials.map((cred) => (
                <li
                  key={cred}
                  className="ch09-cred flex items-start gap-2.5 px-4 md:px-5 py-2 md:py-2.5"
                >
                  <span className="w-1 h-1 rounded-full bg-gold/55 mt-1.5 shrink-0" />
                  <p className="font-inter text-paper/65 text-[10px] md:text-[11px] leading-snug">
                    {cred}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
