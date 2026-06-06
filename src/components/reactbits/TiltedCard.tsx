"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

interface TiltedCardProps {
  children: ReactNode;
  className?: string;
  /** Max tilt angle in degrees */
  maxTilt?: number;
  /** Perspective depth in px */
  perspective?: number;
  /** Scale on hover */
  scaleOnHover?: number;
}

/**
 * 3D perspective tilt card that responds to pointer position.
 * Used on newspaper articles and museum exhibit photographs.
 */
export default function TiltedCard({
  children,
  className,
  maxTilt = 6,
  perspective = 800,
  scaleOnHover = 1.02,
}: TiltedCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateX = -y * maxTilt;
    const rotateY = x * maxTilt;
    card.style.transform = `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scaleOnHover})`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale(1)`;
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "will-change-transform cursor-pointer",
        "transition-[box-shadow] duration-300",
        className
      )}
      style={{ transition: "transform 0.1s ease-out" }}
    >
      {children}
    </div>
  );
}
