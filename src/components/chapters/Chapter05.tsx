"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import ScrollVelocity from "@/components/reactbits/ScrollVelocity";
import WorldMapTravel from "@/components/three/WorldMapTravel";
import { CH05 } from "@/data/story";

const PLACE_GROUPS = [
  { region: "India",         places: "Karumuru · Chennai",                          note: "Where it began" },
  { region: "Asia",          places: "Singapore · Kuala Lumpur · Kathmandu",        note: "Priya · Sahasavanthudu" },
  { region: "Europe",        places: "Frankfurt · Paris · Amsterdam · Brussels",    note: "Prema Pitchi" },
  { region: "United States", places: "New York",                                    note: "Prema Pitchi" },
] as const;

function FilmCard({
  title,
  poster,
  stars,
  location,
}: {
  title: string;
  poster: string;
  stars: string;
  location: string;
}) {
  return (
    <div className="group flex gap-2.5 items-center border border-white/8 bg-white/[0.02] rounded-sm p-2">
      <div className="relative w-10 h-14 shrink-0 bg-cinema-mid rounded-sm overflow-hidden">
        <Image
          src={poster}
          alt={title}
          fill
          className="object-cover opacity-90 group-hover:opacity-100 transition-opacity"
          sizes="40px"
          unoptimized
        />
      </div>
      <div className="min-w-0 flex-1">
        <h4 className="font-playfair text-paper text-xs truncate">{title}</h4>
        <p className="font-inter text-cinema-gray/50 text-[8px] mt-0.5 truncate">{stars}</p>
        <p className="font-inter text-gold/45 text-[7px] tracking-wider uppercase mt-0.5 truncate">
          {location}
        </p>
      </div>
    </div>
  );
}

export default function Chapter05() {
  const sectionRef = useRef<HTMLDivElement>(null);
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
      y: 20,
      duration: 0.6,
      ease: "power2.out",
      scrollTrigger: { trigger: section, start: "top 80%", once: true },
    });
  }, { scope: sectionRef });

  return (
    <section
      id="chapter-05"
      ref={sectionRef}
      className="relative h-screen overflow-hidden bg-background chapter-section"
    >
      <div className="relative z-10 h-full max-w-6xl mx-auto px-6 md:px-10 flex flex-col pt-10 pb-12 md:pt-12 md:pb-14">

        {/* Compact header */}
        <header className="shrink-0 text-center mb-5 md:mb-6">
          <p className="font-inter text-[9px] tracking-[0.55em] uppercase text-gold/45 mb-2">
            Chapter 05
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl text-paper tracking-tight">
            The Cameraman
          </h2>
          <p className="font-inter text-cinema-gray/55 text-xs mt-1.5">
            Foreign shoots across the world
          </p>
        </header>

        {/* Main row — map + places */}
        <div
          ref={contentRef}
          className="flex-1 grid grid-cols-1 md:grid-cols-[1fr_1.1fr] gap-5 md:gap-8 items-center min-h-0"
        >
          {/* Map */}
          <div className="relative h-full flex items-center justify-center min-h-0">
            <WorldMapTravel className="w-full max-h-[30vh] md:max-h-none" />
          </div>

          {/* Places */}
          <div className="flex flex-col justify-center gap-3 md:gap-4 min-h-0 overflow-hidden">
            <p className="font-mono text-[7px] tracking-[0.5em] uppercase text-cinema-gray/35">
              Places Filmed
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
              {PLACE_GROUPS.map((group) => (
                <div
                  key={group.region}
                  className="border border-white/6 rounded-sm px-3 py-2.5 bg-white/[0.015]"
                >
                  <p className="font-inter text-[8px] tracking-[0.3em] uppercase text-gold/55 mb-1.5">
                    {group.region}
                  </p>
                  <p className="font-playfair text-paper/80 text-xs md:text-sm leading-snug">
                    {group.places}
                  </p>
                  <p className="font-inter text-cinema-gray/38 text-[8px] mt-1 italic">
                    {group.note}
                  </p>
                </div>
              ))}
            </div>

            <p className="font-playfair italic text-cinema-gray/55 text-xs mt-1 hidden md:block">
              {CH05.caption}
            </p>
          </div>
        </div>

        {/* Films row */}
        <div className="shrink-0 grid grid-cols-3 gap-2 md:gap-3 mt-4 md:mt-5 max-w-4xl mx-auto w-full">
          {CH05.shootingFilms.map((film) => (
            <FilmCard key={film.title} {...film} />
          ))}
        </div>

        <p className="shrink-0 text-center font-playfair italic text-cinema-gray/50 text-[10px] mt-3 md:hidden">
          {CH05.caption}
        </p>
      </div>

      <div className="absolute bottom-0 inset-x-0 z-20 pb-1.5">
        <ScrollVelocity
          text={CH05.velocityText}
          baseSpeed={30}
          velocityMultiplier={4}
          className="font-inter text-[9px] tracking-[0.35em] text-gold/25 uppercase"
        />
      </div>
    </section>
  );
}
