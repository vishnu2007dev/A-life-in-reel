"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/utils";

interface SplitTextProps {
  text: string;
  className?: string;
  charClassName?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  from?: "bottom" | "top" | "left" | "right";
  distance?: number;
  once?: boolean;
  onAnimationComplete?: () => void;
}

export default function SplitText({
  text,
  className,
  charClassName,
  delay = 0,
  stagger = 0.025,
  duration = 0.55,
  from = "bottom",
  distance = 30,
  once = true,
  onAnimationComplete,
}: SplitTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once, margin: "-5% 0px" });

  const chars = text.split("");

  const getInitial = () => {
    switch (from) {
      case "bottom": return { opacity: 0, y: distance };
      case "top":    return { opacity: 0, y: -distance };
      case "left":   return { opacity: 0, x: -distance };
      case "right":  return { opacity: 0, x: distance };
    }
  };

  const getAnimate = () => {
    switch (from) {
      case "bottom": case "top":  return { opacity: 1, y: 0 };
      case "left":  case "right": return { opacity: 1, x: 0 };
    }
  };

  return (
    <span
      ref={ref}
      className={cn("inline-block overflow-hidden", className)}
      aria-label={text}
    >
      {chars.map((char, i) => (
        <motion.span
          key={i}
          initial={getInitial()}
          animate={isInView ? getAnimate() : getInitial()}
          transition={{
            duration,
            delay: delay + i * stagger,
            ease: [0.22, 1, 0.36, 1],
          }}
          onAnimationComplete={
            i === chars.length - 1 ? onAnimationComplete : undefined
          }
          className={cn("inline-block", charClassName)}
          aria-hidden
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}
