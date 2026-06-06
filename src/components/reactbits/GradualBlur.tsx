"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/utils";

interface GradualBlurProps {
  children: React.ReactNode;
  className?: string;
  blur?: number;
  duration?: number;
  delay?: number;
  once?: boolean;
  scale?: number;
}

/**
 * Cinematic depth-of-field reveal.
 * Content sharpens from a blurred state as it enters the viewport.
 */
export default function GradualBlur({
  children,
  className,
  blur = 12,
  duration = 1.1,
  delay = 0,
  once = true,
  scale = 1.03,
}: GradualBlurProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ filter: `blur(${blur}px)`, scale, opacity: 0.6 }}
      animate={
        isInView
          ? { filter: "blur(0px)", scale: 1, opacity: 1 }
          : { filter: `blur(${blur}px)`, scale, opacity: 0.6 }
      }
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}
