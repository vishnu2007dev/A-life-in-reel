"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import ChapterMarker from "@/components/layout/ChapterMarker";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import BlurText from "@/components/reactbits/BlurText";
import { CHPR } from "@/data/story";
import type { PRFilm } from "@/types";

/* ─── Individual Poster Card ─────────────────────────────────────────────── */
function PosterCard({ film, index }: { film: PRFilm; index: number }) {
  return (
    <div
      className="poster-card flex-shrink-0 w-[200px] md:w-[240px] group cursor-default"
      style={{ paddingRight: "20px" }}
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-sm border border-white/10 bg-cinema-mid shadow-2xl transition-transform duration-500 group-hover:-translate-y-3 group-hover:shadow-gold/20">
        <Image
          src={film.poster}
          alt={film.title}
          fill
          className="object-cover transition-all duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 200px, 240px"
          unoptimized
        />

        {/* Gradient overlay for text */}
        <div className="absolute inset-0 bg-gradient-to-t from-cinema-black via-cinema-black/30 to-transparent" />

        {/* 100 Days badge */}
        <div className="absolute top-3 right-3 bg-gold text-cinema-black font-inter font-bold text-[9px] tracking-[0.15em] uppercase px-2 py-1 rounded-sm">
          {film.days} Days
        </div>

        {/* Bottom info */}
        <div className="absolute bottom-0 inset-x-0 p-3">
          <p className="font-playfair text-paper text-sm leading-tight line-clamp-2 mb-1">
            {film.title}
          </p>
          <p className="font-inter text-paper/50 text-[10px] leading-snug line-clamp-2">
            {film.stars}
          </p>
          {film.director && (
            <p className="font-inter text-gold/40 text-[9px] mt-1 tracking-wide">
              Dir. {film.director}
            </p>
          )}
        </div>
      </div>

      {/* Index number below */}
      <p className="mt-3 font-inter text-paper/20 text-[10px] tracking-[0.3em] text-center">
        {String(index + 1).padStart(2, "0")}
      </p>
    </div>
  );
}

/* ─── Main Chapter ───────────────────────────────────────────────────────── */
export default function ChapterPR() {
  const sectionRef  = useRef<HTMLDivElement>(null);
  const introRef    = useRef<HTMLDivElement>(null);
  const trackRef    = useRef<HTMLDivElement>(null);
  const wrapperRef  = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const section  = sectionRef.current;
    const intro    = introRef.current;
    const track    = trackRef.current;
    const wrapper  = wrapperRef.current;
    if (!section || !intro || !track || !wrapper) return;

    // Phase 1 — Pin the intro title card, then fade it out
    ScrollTrigger.create({
      trigger: intro,
      pin: true,
      start: "top top",
      end: "+=80%",
      scrub: false,
    });

    gsap.to(intro, {
      opacity: 0,
      y: -40,
      ease: "power2.in",
      scrollTrigger: {
        trigger: intro,
        start: "+=50%",
        end: "+=80%",
        scrub: 1,
      },
    });

    // Phase 2 — Horizontal scroll poster wall
    const totalShift = track.scrollWidth - window.innerWidth + 80;

    gsap.to(track, {
      x: -totalShift,
      ease: "none",
      scrollTrigger: {
        trigger: wrapper,
        pin: true,
        scrub: 1,
        start: "top top",
        end: `+=${totalShift}`,
        invalidateOnRefresh: true,
      },
    });

    // Staggered entrance for cards
    const cards = track.querySelectorAll<HTMLDivElement>(".poster-card");
    gsap.fromTo(
      cards,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: "power2.out",
        scrollTrigger: {
          trigger: wrapper,
          start: "top 80%",
        },
      }
    );
  }, { scope: sectionRef });

  return (
    <div ref={sectionRef} id="chapter-pr">

      {/* ── Intro title card (pinned) ── */}
      <div
        ref={introRef}
        className="relative h-screen flex flex-col justify-center bg-background overflow-hidden pl-12 md:pl-20 pr-8"
      >
        {/* Subtle vertical lines */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.025]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, #C9A96E 0px, #C9A96E 1px, transparent 1px, transparent 80px)",
          }}
        />

        <AnimatedContent delay={0.1} direction="up" className="relative z-10">
          <ChapterMarker number="PR" />
        </AnimatedContent>

        <div className="relative z-10 mt-6 max-w-3xl">
          <h2 className="font-playfair text-5xl md:text-6xl lg:text-7xl text-paper leading-[1.05] tracking-tight">
            <BlurText text="The Man Behind" stagger={0.04} delay={0.15} blur={12} duration={0.9} />
            <br />
            <span className="text-gold">
              <BlurText text="200 Films." stagger={0.04} delay={0.45} blur={12} duration={0.9} />
            </span>
          </h2>

          <AnimatedContent delay={0.7} direction="up" className="mt-8 max-w-xl">
            <p className="font-inter text-paper/55 text-base md:text-lg leading-relaxed">
              Telugu. Tamil. Four decades.
              <br />
              When these films ran 100 days — his name was behind every press release,
              every premiere, every newspaper column.
            </p>
          </AnimatedContent>

          <AnimatedContent delay={0.9} direction="up" className="mt-8">
            <div className="flex items-center gap-4">
              <span className="block w-12 h-px bg-gold/60" />
              <span className="font-inter text-[10px] tracking-[0.4em] uppercase text-gold/60">
                Press Relations Officer · Telugu & Tamil Cinema
              </span>
            </div>
          </AnimatedContent>
        </div>

        {/* Scroll hint */}
        <AnimatedContent delay={1.2} direction="up" className="absolute bottom-10 left-12 md:left-20 z-10">
          <p className="font-inter text-[10px] tracking-[0.35em] uppercase text-paper/25 flex items-center gap-3">
            <span className="block w-6 h-px bg-paper/25" />
            Scroll to explore
          </p>
        </AnimatedContent>
      </div>

      {/* ── Horizontal poster wall ── */}
      <div
        ref={wrapperRef}
        className="relative h-screen overflow-hidden bg-background"
      >
        {/* Section header — stays visible */}
        <div className="absolute top-8 md:top-10 left-12 md:left-20 z-20 flex items-baseline gap-4">
          <h3 className="font-playfair text-2xl md:text-3xl lg:text-4xl text-gold tracking-tight">
            100 Days Club
          </h3>
          <span className="hidden sm:block w-10 h-px bg-gold/30 mb-1" />
          <span className="font-inter text-[10px] md:text-xs tracking-[0.3em] uppercase text-paper/30 mb-1">
            {CHPR.films.length} films
          </span>
        </div>

        {/* Gold vignette edges */}
        <div className="absolute left-0 inset-y-0 w-16 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 inset-y-0 w-16 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        {/* Horizontal track */}
        <div
          ref={trackRef}
          className="absolute inset-y-0 left-0 flex items-center will-change-transform"
          style={{ paddingLeft: "80px", paddingRight: "120px" }}
        >
          {CHPR.films.map((film, i) => (
            <PosterCard key={film.title} film={film} index={i} />
          ))}

          {/* End card */}
          <div className="flex-shrink-0 w-[260px] flex flex-col items-start justify-center pl-8 border-l border-gold/20 ml-4">
            <p className="font-inter text-[10px] tracking-[0.4em] uppercase text-gold/50 mb-4">
              And many more
            </p>
            <p className="font-playfair text-paper/40 text-3xl leading-tight">
              200+<br />films.
            </p>
            <p className="font-inter text-paper/25 text-xs mt-4 leading-relaxed max-w-[180px]">
              Telugu & Tamil cinema. Four decades as Press Relations Officer.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
