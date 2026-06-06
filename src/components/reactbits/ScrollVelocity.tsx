"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useVelocity,
  useTransform,
  useSpring,
  useAnimationFrame,
} from "motion/react";
import { cn } from "@/lib/utils";

interface ScrollVelocityProps {
  text: string;
  /** Repeats of the text in the marquee */
  repeats?: number;
  className?: string;
  baseSpeed?: number;
  velocityMultiplier?: number;
}

/**
 * Infinite marquee whose speed distorts with scroll velocity.
 * The faster you scroll, the more it stretches.
 */
export default function ScrollVelocity({
  text,
  repeats = 4,
  className,
  baseSpeed = 50,
  velocityMultiplier = 3,
}: ScrollVelocityProps) {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [-3000, 0, 3000], [-velocityMultiplier, 1, velocityMultiplier]);

  const xRef = useRef(0);
  const dirRef = useRef(1);
  const trackRef = useRef<HTMLDivElement>(null);

  useAnimationFrame((_, delta) => {
    const vf = velocityFactor.get();
    xRef.current -= baseSpeed * (delta / 1000) * vf;

    const track = trackRef.current;
    if (!track) return;
    const halfWidth = track.scrollWidth / (repeats * 2);
    if (Math.abs(xRef.current) >= halfWidth) {
      xRef.current = 0;
    }

    track.style.transform = `translateX(${xRef.current}px)`;
  });

  const repeated = Array.from({ length: repeats * 2 }, () => text);

  return (
    <div className={cn("overflow-hidden whitespace-nowrap", className)}>
      <div ref={trackRef} className="inline-flex will-change-transform">
        {repeated.map((t, i) => (
          <span key={i} className="inline-block px-8">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
