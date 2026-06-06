"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useAnimationFrame } from "motion/react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { CH06 } from "@/data/story";
import type { NewspaperArticle, Publication } from "@/types";

function ArchiveScrollGallery({ articles }: { articles: NewspaperArticle[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const xRef = useRef(0);
  const [hovered, setHovered] = useState(false);
  const [selected, setSelected] = useState<NewspaperArticle | null>(null);
  const items = [...articles, ...articles];
  const isPaused = hovered || selected !== null;

  useAnimationFrame((_, delta) => {
    if (isPaused) return;
    const track = trackRef.current;
    if (!track) return;

    xRef.current -= 45 * (delta / 1000);
    const loopWidth = track.scrollWidth / 2;
    if (loopWidth > 0 && Math.abs(xRef.current) >= loopWidth) {
      xRef.current = 0;
    }
    track.style.transform = `translateX(${xRef.current}px)`;
  });

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <>
      <div
        className="relative w-full overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div ref={trackRef} className="flex gap-4 md:gap-5 w-max will-change-transform pl-4">
          {items.map((article, i) => (
            <button
              key={`${article.src}-${i}`}
              type="button"
              onClick={() => setSelected(article)}
              className="relative shrink-0 w-44 md:w-52 aspect-[3/4] overflow-hidden bg-cinema-mid rounded-sm border border-white/8 cursor-pointer text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
              aria-label={`View article: ${article.headline}`}
            >
              <Image
                src={article.src}
                alt={article.alt}
                fill
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                sizes="208px"
                unoptimized
              />
              <div className="absolute inset-0 bg-paper/5 mix-blend-overlay pointer-events-none" />
              <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-cinema-black/90 to-transparent pointer-events-none">
                <p className="font-inter text-paper/75 text-[10px] leading-snug line-clamp-2">
                  {article.headline}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-6 md:p-10"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.headline}
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="flex flex-col items-center max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full flex justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selected.src}
                  alt={selected.alt}
                  className="max-h-[75vh] max-w-full w-auto h-auto object-contain rounded-sm border border-white/10 shadow-2xl"
                />
              </div>
              <p className="mt-5 font-inter text-paper/80 text-sm md:text-base text-center max-w-lg leading-relaxed">
                {selected.headline}
              </p>
              <p className="mt-3 font-mono text-[9px] tracking-[0.35em] uppercase text-cinema-gray/40">
                Click outside to close
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function PublicationCard({ pub }: { pub: Publication }) {
  return (
    <div
      className={cn(
        "ch06-card flex flex-col rounded-sm border px-3 pt-3 pb-3.5 md:px-3.5 md:pt-3.5 md:pb-4 min-h-[5.75rem] md:min-h-[6.25rem]",
        pub.featured
          ? "border-gold/35 bg-gold/[0.06]"
          : "border-white/7 bg-white/[0.02] hover:border-white/12"
      )}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <span className="font-inter text-[6px] md:text-[7px] tracking-[0.25em] uppercase text-gold/50 leading-tight">
          {pub.role}
        </span>
        <span className="font-mono text-[6px] md:text-[7px] text-cinema-gray/40 shrink-0">
          {pub.period}
        </span>
      </div>

      <h3
        className={cn(
          "font-playfair text-xs md:text-sm leading-snug",
          pub.featured ? "text-gold" : "text-paper/88"
        )}
      >
        {pub.name}
      </h3>

      {pub.detail && (
        <p className="font-inter text-cinema-gray/48 text-[8px] md:text-[9px] mt-2 leading-relaxed">
          {pub.detail}
        </p>
      )}
    </div>
  );
}

export default function Chapter06() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const frameRef   = useRef<HTMLDivElement>(null);
  const gridRef    = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const section = sectionRef.current;
    const frame   = frameRef.current;
    const grid    = gridRef.current;
    if (!section || !frame) return;

    ScrollTrigger.create({
      trigger: frame,
      pin: true,
      start: "top top",
      end: "+=90%",
    });

    if (grid) {
      const cards = grid.querySelectorAll(".ch06-card");
      gsap.fromTo(
        cards,
        { opacity: 0, y: 16, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          ease: "power2.out",
          stagger: 0.05,
          scrollTrigger: { trigger: frame, start: "top 70%", once: true },
        }
      );
    }

  }, { scope: sectionRef });

  return (
    <section
      id="chapter-06"
      ref={sectionRef}
      className="relative bg-background chapter-section"
    >
      {/* ── Single-frame career grid ── */}
      <div
        ref={frameRef}
        className="relative h-screen overflow-hidden flex flex-col px-6 md:px-12 lg:px-16 pt-10 pb-8 md:pt-12 md:pb-10"
      >
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, #A0A0A0 0px, #A0A0A0 1px, transparent 1px, transparent 28px)",
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto w-full h-full flex flex-col min-h-0">

          {/* Compact header */}
          <header className="shrink-0 text-center mb-4 md:mb-5">
            <p className="font-inter text-[9px] tracking-[0.55em] uppercase text-gold/45 mb-1.5">
              Chapter 06
            </p>
            <h2 className="font-playfair text-2xl md:text-3xl lg:text-4xl text-paper tracking-tight">
              The Journalist
            </h2>
            <p className="font-playfair italic text-paper/55 text-xs md:text-sm mt-2 max-w-lg mx-auto leading-relaxed">
              {CH06.intro.replace("\n", " ")}
            </p>
            <div className="flex flex-wrap justify-center gap-1.5 mt-3">
              {CH06.languages.map((lang) => (
                <span
                  key={lang}
                  className="font-inter text-[7px] tracking-[0.3em] uppercase text-gold/50 border border-gold/15 px-2 py-0.5 rounded-sm"
                >
                  {lang}
                </span>
              ))}
            </div>
          </header>

          {/* Publication grid */}
          <div className="flex-1 flex flex-col justify-center min-h-0">
            <p className="font-mono text-[7px] tracking-[0.45em] uppercase text-cinema-gray/30 mb-3 text-center shrink-0">
              Ten Publications · Five Decades
            </p>

            <div
              ref={gridRef}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 md:gap-2.5 items-stretch"
            >
              {CH06.publications.map((pub) => (
                <PublicationCard key={pub.name + pub.period} pub={pub} />
              ))}
            </div>

            <p className="shrink-0 text-center font-inter text-cinema-gray/40 text-[9px] md:text-[10px] mt-4 max-w-2xl mx-auto leading-relaxed">
              {CH06.bodyText}
            </p>
          </div>
        </div>
      </div>

      {/* ── Archives — auto-scrolling gallery ── */}
      <div className="ch06-archives relative py-14 md:py-20">
        <p className="font-mono text-[8px] tracking-[0.5em] uppercase text-cinema-gray/35 mb-6 px-6 md:px-12 lg:px-16">
          From the Archives
        </p>
        <ArchiveScrollGallery articles={CH06.articles} />
      </div>
    </section>
  );
}
