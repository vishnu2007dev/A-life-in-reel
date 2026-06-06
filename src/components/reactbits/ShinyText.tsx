"use client";

import { cn } from "@/lib/utils";

interface ShinyTextProps {
  text: string;
  className?: string;
  /** Speed of the sweep animation in seconds */
  speed?: number;
  /** Base text color (used in bg-clip gradient). Defaults to gold. */
  color?: string;
}

/**
 * Metallic sheen sweep animation tuned to the cinema gold (#C9A96E).
 * Pure CSS — no JS required.
 */
export default function ShinyText({
  text,
  className,
  speed = 2.5,
}: ShinyTextProps) {
  return (
    <span
      className={cn("relative inline-block select-none", className)}
      style={
        {
          "--shine-speed": `${speed}s`,
        } as React.CSSProperties
      }
    >
      {/* Base text layer */}
      <span className="text-gold">{text}</span>

      {/* Sheen overlay */}
      <span
        aria-hidden
        className="absolute inset-0 bg-clip-text text-transparent pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(105deg, transparent 30%, rgba(232,201,138,0.9) 50%, transparent 70%)",
          backgroundSize: "200% 100%",
          backgroundPositionX: "-100%",
          animation: `shimmer-sweep var(--shine-speed) linear infinite`,
          WebkitBackgroundClip: "text",
        }}
      >
        {text}
      </span>
    </span>
  );
}
