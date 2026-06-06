"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import ChapterMarker from "@/components/layout/ChapterMarker";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import BlurText from "@/components/reactbits/BlurText";
import ScrollReveal from "@/components/reactbits/ScrollReveal";
import { CHDub } from "@/data/story";
import type { DubbingFilm } from "@/types";

/* ─── Language direction badge ───────────────────────────────────────────── */
function LangBadge({ from, to }: { from: string; to: string }) {
  return (
    <div className="inline-flex items-center gap-1 bg-cinema-black/80 border border-white/10 px-2.5 py-1 rounded-sm backdrop-blur-sm">
      <span className="font-inter text-[9px] tracking-[0.15em] uppercase text-paper/70 font-medium">
        {from}
      </span>
      <span className="text-gold text-[11px] font-bold leading-none">→</span>
      <span className="font-inter text-[9px] tracking-[0.15em] uppercase text-gold font-bold">
        {to}
      </span>
    </div>
  );
}

/* ─── Film card ──────────────────────────────────────────────────────────── */
function DubCard({ film, index }: { film: DubbingFilm; index: number }) {
  const isEven = index % 2 === 0;

  return (
    <div
      className="dub-card group relative flex flex-col"
      style={{ marginTop: isEven ? 0 : "3rem" }}
    >
      {/* Language badge — sits above the poster, always readable */}
      <div className="mb-2 flex justify-center">
        <LangBadge from={film.from} to={film.to} />
      </div>

      {/* Poster */}
      <div className="relative aspect-[2/3] overflow-hidden rounded-sm border border-white/8 bg-cinema-mid shadow-xl transition-transform duration-500 group-hover:-translate-y-2 group-hover:shadow-gold/10">
        <Image
          src={film.poster}
          alt={film.title}
          fill
          className="object-cover transition-all duration-700 group-hover:scale-105"
          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 20vw"
          unoptimized
        />
        {/* Dark gradient at bottom for text */}
        <div className="absolute inset-0 bg-gradient-to-t from-cinema-black/80 via-transparent to-transparent" />
      </div>

      {/* Info below poster */}
      <div className="mt-3 px-1">
        <p className="font-playfair text-paper text-sm leading-tight">{film.title}</p>
        <p className="font-inter text-paper/40 text-[11px] mt-1 leading-snug">{film.stars}</p>
      </div>
    </div>
  );
}

/* ─── Main Chapter ───────────────────────────────────────────────────────── */
export default function ChapterDub() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Staggered entrance for cards
    const cards = section.querySelectorAll<HTMLDivElement>(".dub-card");
    gsap.fromTo(
      cards,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: section.querySelector(".dub-grid"),
          start: "top 75%",
        },
      }
    );
  }, { scope: sectionRef });

  return (
    <section
      id="chapter-dub"
      ref={sectionRef}
      className="relative min-h-screen bg-background chapter-section py-24 md:py-36 pl-12 md:pl-20 pr-8 overflow-hidden"
    >
      {/* Subtle diagonal texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #C9A96E 0px, #C9A96E 1px, transparent 1px, transparent 40px)",
        }}
      />

      <div className="relative z-10 max-w-6xl">
        {/* Header */}
        <AnimatedContent delay={0.1} direction="up">
          <ChapterMarker number="DUB" />
        </AnimatedContent>

        <div className="mt-6 max-w-2xl">
          <h2 className="font-playfair text-5xl md:text-6xl text-paper leading-[1.05] tracking-tight">
            <BlurText text="The Film Maker." stagger={0.04} delay={0.15} blur={12} duration={0.9} />
          </h2>
        </div>

        <AnimatedContent delay={0.5} direction="up" className="mt-6 max-w-xl">
          <p className="font-inter text-paper/55 text-base leading-relaxed">
            {CHDub.body}
          </p>
        </AnimatedContent>

        {/* Language legend */}
        <AnimatedContent delay={0.65} direction="up" className="mt-6 flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="block w-3 h-3 rounded-sm bg-white/10 border border-white/20" />
            <span className="font-inter text-[10px] tracking-[0.3em] uppercase text-paper/40">Original</span>
          </div>
          <span className="text-gold/40 text-sm">→</span>
          <div className="flex items-center gap-2">
            <span className="block w-3 h-3 rounded-sm bg-gold/20 border border-gold/40" />
            <span className="font-inter text-[10px] tracking-[0.3em] uppercase text-gold/60">Dubbed language</span>
          </div>
        </AnimatedContent>

        {/* Gold divider */}
        <AnimatedContent delay={0.75} direction="up" className="mt-8 flex items-center gap-4">
          <span className="block w-10 h-px bg-gold/50" />
          <span className="block w-1.5 h-1.5 rounded-full bg-gold/50" />
        </AnimatedContent>

        {/* Poster grid — staggered two-row offset */}
        <div
          className="dub-grid mt-14 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-4 md:gap-5 items-start"
        >
          {CHDub.films.map((film, i) => (
            <DubCard key={film.title} film={film} index={i} />
          ))}
        </div>

        {/* Pull quote */}
        <ScrollReveal delay={0.2} className="mt-16 md:mt-20 max-w-lg">
          <blockquote className="border-l-2 border-gold/40 pl-6">
            <p className="font-playfair italic text-gold/60 text-xl md:text-2xl leading-relaxed">
              &ldquo;{CHDub.pullQuote}&rdquo;
            </p>
          </blockquote>
        </ScrollReveal>
      </div>
    </section>
  );
}
