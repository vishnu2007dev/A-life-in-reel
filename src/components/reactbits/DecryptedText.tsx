"use client";

import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*<>/|\\";

interface DecryptedTextProps {
  text: string;
  className?: string;
  /** Cycles per character before resolving */
  cyclesPerChar?: number;
  /** Milliseconds between each frame */
  speed?: number;
  /** Trigger decryption on mount or on hover */
  trigger?: "mount" | "hover" | "inview";
  onComplete?: () => void;
}

export default function DecryptedText({
  text,
  className,
  cyclesPerChar = 6,
  speed = 35,
  trigger = "mount",
  onComplete,
}: DecryptedTextProps) {
  const [displayText, setDisplayText] = useState(
    trigger === "mount" ? text.replace(/./g, "·") : text
  );
  const [isAnimating, setIsAnimating] = useState(trigger === "mount");
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const frameRef = useRef(0);
  const resolvedRef = useRef(0);

  const startDecrypt = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    frameRef.current = 0;
    resolvedRef.current = 0;
  };

  useEffect(() => {
    if (!isAnimating) return;

    intervalRef.current = setInterval(() => {
      frameRef.current += 1;
      const resolvedCount = Math.min(
        Math.floor(frameRef.current / cyclesPerChar),
        text.length
      );
      resolvedRef.current = resolvedCount;

      setDisplayText(
        text
          .split("")
          .map((char, i) => {
            if (char === " ") return " ";
            if (i < resolvedCount) return char;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      if (resolvedCount >= text.length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setIsAnimating(false);
        onComplete?.();
      }
    }, speed);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isAnimating, text, cyclesPerChar, speed, onComplete]);

  const handlers =
    trigger === "hover"
      ? { onMouseEnter: startDecrypt }
      : {};

  return (
    <span
      className={cn("font-mono tracking-wider", className)}
      {...handlers}
    >
      {displayText}
    </span>
  );
}
