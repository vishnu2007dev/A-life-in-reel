"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

interface LetterGlitchProps {
  className?: string;
  /** Number of columns */
  cols?: number;
  /** Number of rows */
  rows?: number;
  color?: string;
  opacity?: number;
  /** Update interval in ms */
  speed?: number;
}

/**
 * Matrix-style letter grid background.
 * Used as ambient backdrop in Chapter 07 Encyclopedia.
 */
export default function LetterGlitch({
  className,
  cols = 20,
  rows = 10,
  color = "#A0A0A0",
  opacity = 0.07,
  speed = 120,
}: LetterGlitchProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cells = Array.from(grid.querySelectorAll<HTMLSpanElement>("span"));

    const update = () => {
      const count = Math.ceil(cells.length * 0.08);
      for (let i = 0; i < count; i++) {
        const cell = cells[Math.floor(Math.random() * cells.length)];
        if (cell) cell.textContent = CHARS[Math.floor(Math.random() * CHARS.length)];
      }
    };

    const interval = setInterval(update, speed);
    return () => clearInterval(interval);
  }, [speed]);

  const total = cols * rows;

  return (
    <div
      ref={gridRef}
      className={cn("absolute inset-0 pointer-events-none select-none overflow-hidden", className)}
      aria-hidden="true"
      style={{ opacity }}
    >
      <div
        className="w-full h-full font-mono text-xs leading-relaxed tracking-widest"
        style={{
          color,
          display: "grid",
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gridTemplateRows: `repeat(${rows}, 1fr)`,
        }}
      >
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className="flex items-center justify-center overflow-hidden">
            {CHARS[Math.floor(Math.random() * CHARS.length)]}
          </span>
        ))}
      </div>
    </div>
  );
}
