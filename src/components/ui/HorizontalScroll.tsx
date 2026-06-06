"use client";

import { useRef, useEffect, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface HorizontalScrollProps {
  children: ReactNode;
  /** Extra pixels of scroll travel beyond the track width. Default: 0 */
  extraScroll?: number;
  className?: string;
  trackClassName?: string;
}

/**
 * GSAP pin + scrub horizontal scroll container.
 * The outer div is pinned; the inner track translates on scroll.
 *
 * Usage:
 * <HorizontalScroll>
 *   <ExhibitCard />  <ExhibitCard />  ...
 * </HorizontalScroll>
 */
export default function HorizontalScroll({
  children,
  extraScroll = 0,
  className,
  trackClassName,
}: HorizontalScrollProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const track = trackRef.current;
    if (!outer || !track) return;

    // Run after paint so track.scrollWidth is accurate
    const ctx = gsap.context(() => {
      const totalShift = track.scrollWidth - window.innerWidth + extraScroll;

      gsap.to(track, {
        x: -totalShift,
        ease: "none",
        scrollTrigger: {
          trigger: outer,
          pin: true,
          scrub: 1,
          start: "top top",
          end: `+=${totalShift}`,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => ctx.revert();
  }, [extraScroll]);

  return (
    <div ref={outerRef} className={`overflow-hidden ${className ?? ""}`}>
      <div
        ref={trackRef}
        className={`horizontal-track will-change-transform ${trackClassName ?? ""}`}
      >
        {children}
      </div>
    </div>
  );
}
