"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const PERFORATION_COUNT = 48;

export default function FilmReel() {
  const reelRef = useRef<HTMLDivElement>(null);
  const perforations = Array.from({ length: PERFORATION_COUNT });

  useEffect(() => {
    const reel = reelRef.current;
    if (!reel) return;

    // Scroll the reel strip downwards as the user scrolls
    const st = ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
      onUpdate: (self) => {
        gsap.set(reel, { y: `-${self.progress * 50}%` });
      },
    });

    return () => st.kill();
  }, []);

  return (
    <aside
      aria-hidden="true"
      className="fixed left-0 top-0 h-screen w-7 z-40 pointer-events-none overflow-hidden select-none"
    >
      {/* Vertical dark strip */}
      <div className="absolute inset-0 bg-cinema-dark border-r border-white/5" />

      {/* Scrolling perforations */}
      <div
        ref={reelRef}
        className="relative flex flex-col items-center gap-[10px] pt-3 will-change-transform"
        style={{ height: "200%" }}
      >
        {[...perforations, ...perforations].map((_, i) => (
          <div
            key={i}
            className="w-[14px] h-[20px] border border-white/15 rounded-[2px] bg-cinema-black flex-shrink-0"
          />
        ))}
      </div>

      {/* Top and bottom vignettes */}
      <div className="absolute top-0 inset-x-0 h-8 bg-gradient-to-b from-cinema-black to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-8 bg-gradient-to-t from-cinema-black to-transparent" />
    </aside>
  );
}
