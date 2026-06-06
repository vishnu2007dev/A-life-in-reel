"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  /** Spotlight radius in px */
  radius?: number;
  /** Spotlight color (RGBA string) */
  spotColor?: string;
}

/**
 * Card with a cursor-tracked spotlight that follows the pointer.
 * Tuned to cinema gold for the Nandi Award card in Chapter 11.
 */
export default function SpotlightCard({
  children,
  className,
  radius = 320,
  spotColor = "rgba(201, 169, 110, 0.12)",
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--spot-x", `${x}px`);
    card.style.setProperty("--spot-y", `${y}px`);
    card.style.setProperty("--spot-color", spotColor);
    card.style.setProperty("--spot-radius", `${radius}px`);
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--spot-color", "transparent");
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative overflow-hidden border border-white/10 rounded-sm",
        "bg-cinema-mid transition-colors duration-300",
        className
      )}
      style={
        {
          "--spot-x": "50%",
          "--spot-y": "50%",
          "--spot-color": "transparent",
          "--spot-radius": `${radius}px`,
          backgroundImage: `radial-gradient(circle var(--spot-radius) at var(--spot-x) var(--spot-y), var(--spot-color), transparent)`,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
