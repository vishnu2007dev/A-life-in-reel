"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

interface ScrollFloatProps {
  children: React.ReactNode;
  /** Parallax offset in px — positive = moves up on scroll */
  distance?: number;
  className?: string;
}

/**
 * Subtle vertical parallax drift tied to scroll position.
 * Ideal for floating location labels or supporting text.
 */
export default function ScrollFloat({
  children,
  distance = 30,
  className,
}: ScrollFloatProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}
