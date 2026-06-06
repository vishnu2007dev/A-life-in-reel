"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/utils";

interface AnimatedContentProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right";
  distance?: number;
  delay?: number;
  duration?: number;
  once?: boolean;
  threshold?: number;
}

function getInitial(direction: "up" | "down" | "left" | "right", distance: number) {
  switch (direction) {
    case "up":    return { opacity: 0, y:  distance };
    case "down":  return { opacity: 0, y: -distance };
    case "left":  return { opacity: 0, x:  distance };
    case "right": return { opacity: 0, x: -distance };
  }
}

function getAnimate(direction: "up" | "down" | "left" | "right") {
  switch (direction) {
    case "up":    case "down":  return { opacity: 1, y: 0 };
    case "left":  case "right": return { opacity: 1, x: 0 };
  }
}

/**
 * Scroll/mount entrance wrapper.
 * Replaces boilerplate `motion.div whileInView` patterns throughout chapters.
 */
export default function AnimatedContent({
  children,
  className,
  direction = "up",
  distance = 32,
  delay = 0,
  duration = 0.7,
  once = true,
  threshold = 0.15,
}: AnimatedContentProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, amount: threshold });

  return (
    <motion.div
      ref={ref}
      initial={getInitial(direction, distance)}
      animate={isInView ? getAnimate(direction) : getInitial(direction, distance)}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
