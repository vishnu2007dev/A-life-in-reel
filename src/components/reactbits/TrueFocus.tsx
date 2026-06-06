"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

interface TrueFocusProps {
  /** Array of words/phrases to cycle through */
  words: string[];
  className?: string;
  wordClassName?: string;
  /** Seconds each word stays focused */
  duration?: number;
  /** Seconds between words */
  pause?: number;
  blurAmount?: number;
  loop?: boolean;
  onComplete?: () => void;
}

export default function TrueFocus({
  words,
  className,
  wordClassName,
  duration = 1.2,
  pause = 0.3,
  blurAmount = 8,
  loop = false,
  onComplete,
}: TrueFocusProps) {
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (done) return;

    timerRef.current = setTimeout(() => {
      const next = index + 1;
      if (next >= words.length) {
        if (loop) {
          setIndex(0);
        } else {
          setDone(true);
          onComplete?.();
        }
      } else {
        setIndex(next);
      }
    }, (duration + pause) * 1000);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [index, done, words.length, duration, pause, loop, onComplete]);

  return (
    <div className={cn("relative flex flex-wrap gap-3 items-center", className)}>
      {words.map((word, i) => {
        const isActive = i === index;
        const isPast = i < index || done;

        return (
          <motion.span
            key={word}
            animate={{
              filter: isActive
                ? "blur(0px)"
                : isPast
                  ? "blur(0px)"
                  : `blur(${blurAmount}px)`,
              opacity: isActive ? 1 : isPast ? 0.5 : 0.2,
              scale: isActive ? 1.05 : 1,
            }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "font-playfair text-paper transition-colors",
              isActive && "text-gold",
              wordClassName
            )}
          >
            {word}
          </motion.span>
        );
      })}
    </div>
  );
}
