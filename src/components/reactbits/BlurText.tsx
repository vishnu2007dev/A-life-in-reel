"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/utils";

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
  /** Animation stagger between words in seconds */
  stagger?: number;
  animateBy?: "words" | "chars";
  duration?: number;
  blur?: number;
  once?: boolean;
  onAnimationComplete?: () => void;
}

export default function BlurText({
  text,
  className,
  delay = 0,
  stagger = 0.06,
  animateBy = "words",
  duration = 0.7,
  blur = 10,
  once = true,
  onAnimationComplete,
}: BlurTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once, margin: "-10% 0px" });

  const tokens = animateBy === "words" ? text.split(" ") : text.split("");

  return (
    <span ref={ref} className={cn("inline", className)} aria-label={text}>
      {tokens.map((token, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, filter: `blur(${blur}px)`, y: 8 }}
          animate={
            isInView
              ? { opacity: 1, filter: "blur(0px)", y: 0 }
              : { opacity: 0, filter: `blur(${blur}px)`, y: 8 }
          }
          transition={{
            duration,
            delay: delay + i * stagger,
            ease: [0.22, 1, 0.36, 1],
          }}
          onAnimationComplete={
            i === tokens.length - 1 ? onAnimationComplete : undefined
          }
          className="inline-block"
          aria-hidden
        >
          {token}
          {animateBy === "words" && i < tokens.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </span>
  );
}
