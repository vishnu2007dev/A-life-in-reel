"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import TiltedCard from "@/components/reactbits/TiltedCard";
import { CH08 } from "@/data/story";

function ExhibitPhoto({
  photo,
  index,
  onImageLoad,
}: {
  photo: (typeof CH08.photos)[number];
  index: number;
  onImageLoad: () => void;
}) {
  return (
    <article className="exhibit-photo flex-shrink-0 flex flex-col items-center mx-3 md:mx-5 w-[72vw] sm:w-[52vw] md:w-[36vw] lg:w-[28vw]">
      <TiltedCard maxTilt={2.5} perspective={1400} className="w-full">
        <div className="relative w-full aspect-[3/4] max-h-[38vh] md:max-h-[44vh] bg-cinema-mid border border-white/8 rounded-sm overflow-hidden">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            className="object-contain grayscale hover:grayscale-[20%] transition-all duration-700 p-1"
            sizes="(max-width: 768px) 72vw, 36vw"
            onLoad={onImageLoad}
          />
        </div>
      </TiltedCard>

      <div className="w-full mt-4 px-1">
        <span className="block font-inter text-[9px] tracking-[0.35em] uppercase text-gold/55 mb-1">
          Exhibit {String(index + 1).padStart(2, "0")}
        </span>
        <p className="font-playfair italic text-paper/80 text-sm leading-snug">
          {photo.caption}
        </p>
        {photo.year && (
          <span className="block font-inter text-cinema-gray/45 text-xs mt-1">
            {photo.year}
          </span>
        )}
      </div>
    </article>
  );
}

export default function Chapter08() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef   = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const section = sectionRef.current;
    const wrapper = wrapperRef.current;
    const track   = trackRef.current;
    if (!section || !wrapper || !track) return;

    const getScrollAmount = () => {
      const cards = track.querySelectorAll<HTMLElement>(".exhibit-photo");
      const last = cards[cards.length - 1];
      if (!last) return 0;

      const style = getComputedStyle(track);
      const padRight = parseFloat(style.paddingRight) || 0;
      const endSpacer = track.querySelector<HTMLElement>(".exhibit-end-spacer");
      const spacerWidth = endSpacer?.offsetWidth ?? 0;

      const contentEnd =
        last.offsetLeft + last.offsetWidth + padRight + spacerWidth;
      const margin = 96;

      return Math.max(contentEnd + margin - window.innerWidth, 0);
    };

    gsap.to(track, {
      x: () => -getScrollAmount(),
      ease: "none",
      scrollTrigger: {
        trigger: wrapper,
        pin: true,
        scrub: 1,
        start: "top top",
        end: () => `+=${getScrollAmount()}`,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    });

    const refreshScroll = () => ScrollTrigger.refresh();
    const resizeObserver = new ResizeObserver(refreshScroll);
    resizeObserver.observe(track);

    gsap.delayedCall(0.15, refreshScroll);
    gsap.delayedCall(0.6, refreshScroll);

    const cards = track.querySelectorAll<HTMLElement>(".exhibit-photo");
    gsap.fromTo(
      cards,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: "power2.out",
        scrollTrigger: {
          trigger: wrapper,
          start: "top 85%",
          once: true,
        },
      }
    );

    return () => resizeObserver.disconnect();
  }, { scope: sectionRef });

  const handleImageLoad = () => {
    requestAnimationFrame(() => ScrollTrigger.refresh());
  };

  return (
    <div ref={sectionRef} id="chapter-08" className="relative bg-background chapter-section">

      {/* Pinned horizontal gallery — same pattern as 100 Days Club */}
      <div
        ref={wrapperRef}
        className="relative h-screen overflow-hidden bg-background flex flex-col"
      >
        {/* Header — reserved space, no overlap */}
        <header className="shrink-0 z-20 pt-8 md:pt-10 pb-4 md:pb-5 pl-12 md:pl-20 pr-8 md:pr-12">
          <p className="font-inter text-[9px] tracking-[0.55em] uppercase text-gold/45 mb-2">
            Chapter 08
          </p>
          <h2 className="font-playfair text-2xl md:text-3xl lg:text-4xl text-paper tracking-tight max-w-2xl">
            A Lifetime In Cinema
          </h2>
          <p className="font-inter text-cinema-gray/60 text-xs md:text-sm mt-2 max-w-xl leading-relaxed">
            {CH08.intro}
          </p>
          <p className="font-inter text-cinema-gray/35 text-[9px] tracking-[0.28em] uppercase mt-1.5">
            {CH08.disclaimer}
          </p>
          <div className="mt-3 flex items-center gap-3">
            <span className="font-inter text-cinema-gray/35 text-[9px] tracking-[0.35em] uppercase">
              Scroll to explore
            </span>
            <span className="block w-8 h-px bg-gold/25" />
            <span className="block w-1 h-1 rounded-full bg-gold/35" />
          </div>
        </header>

        {/* Gallery area — fills remaining viewport height */}
        <div className="relative flex-1 min-h-0 overflow-hidden">
          {/* Edge fades */}
          <div className="absolute left-0 inset-y-0 w-12 md:w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 inset-y-0 w-12 md:w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

          {/* Horizontal track — natural width (no right inset) so scroll distance is accurate */}
          <div
            ref={trackRef}
            className="absolute inset-y-0 left-0 flex items-center will-change-transform"
            style={{ paddingLeft: "10vw" }}
          >
            {CH08.photos.map((photo, i) => (
              <ExhibitPhoto
                key={photo.src}
                photo={photo}
                index={i}
                onImageLoad={handleImageLoad}
              />
            ))}
            <div className="exhibit-end-spacer flex-shrink-0 w-[18vw] md:w-[22vw]" aria-hidden />
          </div>
        </div>
      </div>
    </div>
  );
}
