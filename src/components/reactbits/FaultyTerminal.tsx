"use client";

import { cn } from "@/lib/utils";

interface FaultyTerminalProps {
  className?: string;
  scanlineOpacity?: number;
  flickerIntensity?: "subtle" | "moderate" | "heavy";
}

/**
 * CRT terminal aesthetic background.
 * Scanlines + flicker overlay — pure CSS, zero JS.
 * Used as the background for Chapter 07 — The Encyclopedia.
 */
export default function FaultyTerminal({
  className,
  scanlineOpacity = 0.06,
  flickerIntensity = "subtle",
}: FaultyTerminalProps) {
  const flickerClass = {
    subtle: "opacity-[0.97]",
    moderate: "animate-flicker",
    heavy: "animate-flicker opacity-90",
  }[flickerIntensity];

  return (
    <div
      className={cn("absolute inset-0 pointer-events-none overflow-hidden", className)}
      aria-hidden="true"
    >
      {/* Scanlines */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(160, 160, 160, ${scanlineOpacity}) 2px,
            rgba(160, 160, 160, ${scanlineOpacity}) 4px
          )`,
        }}
      />

      {/* Moving scanline */}
      <div className="crt-scanline" />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at center, transparent 50%, rgba(5,5,5,0.7) 100%)",
        }}
      />

      {/* Flicker layer */}
      <div className={cn("absolute inset-0 bg-cinema-black/5", flickerClass)} />
    </div>
  );
}
