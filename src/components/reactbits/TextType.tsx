"use client";

import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface TextTypeProps {
  /** Array of strings to type in sequence */
  lines: string[];
  className?: string;
  /** Milliseconds per character */
  typingSpeed?: number;
  /** Milliseconds to pause after completing a line */
  linePause?: number;
  showCursor?: boolean;
  cursorChar?: string;
  loop?: boolean;
  onComplete?: () => void;
}

export default function TextType({
  lines,
  className,
  typingSpeed = 45,
  linePause = 900,
  showCursor = true,
  cursorChar = "▋",
  loop = false,
  onComplete,
}: TextTypeProps) {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [completedLines, setCompletedLines] = useState<string[]>([]);
  const [isWaiting, setIsWaiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;

    const currentLine = lines[lineIndex] ?? "";

    if (isWaiting) {
      const t = setTimeout(() => {
        setIsWaiting(false);
        const nextLine = lineIndex + 1;
        if (nextLine >= lines.length) {
          if (loop) {
            setCompletedLines([]);
            setLineIndex(0);
            setCharIndex(0);
          } else {
            setDone(true);
            onComplete?.();
          }
        } else {
          setCompletedLines((prev) => [...prev, currentLine]);
          setLineIndex(nextLine);
          setCharIndex(0);
        }
      }, linePause);
      return () => clearTimeout(t);
    }

    if (charIndex < currentLine.length) {
      const t = setTimeout(() => {
        setCharIndex((c) => c + 1);
      }, typingSpeed);
      return () => clearTimeout(t);
    }

    // Line complete — start pause
    setIsWaiting(true);
  }, [charIndex, lineIndex, isWaiting, done, lines, typingSpeed, linePause, loop, onComplete]);

  const currentLine = lines[lineIndex] ?? "";
  const displayedCurrent = currentLine.slice(0, charIndex);

  return (
    <div className={cn("font-mono", className)}>
      {completedLines.map((line, i) => (
        <p key={i} className="opacity-60">
          {line}
        </p>
      ))}
      <p>
        {displayedCurrent}
        {showCursor && !done && (
          <span className="animate-pulse text-gold">{cursorChar}</span>
        )}
      </p>
    </div>
  );
}
