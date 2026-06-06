"use client";

import { cn } from "@/lib/utils";

interface LightRaysProps {
  className?: string;
  /** Apex X as percent of container width */
  originX?: number;
  /** Apex Y as percent of container height */
  originY?: number;
  /** Number of ray beams */
  beams?: number;
  color?: string;
  opacity?: number;
  /** Animation speed factor */
  speed?: number;
  /** Width of the spread cone at its widest point (degrees) */
  spread?: number;
}

/**
 * CSS SVG projector light rays — zero JS.
 * Animated with CSS keyframes for the flicker effect.
 */
export default function LightRays({
  className,
  originX = 50,
  originY = -5,
  beams = 5,
  color = "#C9A96E",
  opacity = 1,
  spread = 55,
}: LightRaysProps) {
  const totalAngle = spread;
  const startAngle = -totalAngle / 2;

  const rays = Array.from({ length: beams }, (_, i) => {
    const angle = startAngle + (i / (beams - 1)) * totalAngle;
    const rad = (angle * Math.PI) / 180;
    const length = 120; // vmax-like length

    const tipX = originX;
    const tipY = originY;
    const baseX1 = tipX + Math.sin(rad) * length;
    const baseY1 = tipY + Math.cos(rad) * length;
    const spread = 8;
    const baseX2 = baseX1 + Math.sin(rad + Math.PI / 2) * spread;
    const baseY2 = baseY1 + Math.cos(rad + Math.PI / 2) * spread;

    return { tipX, tipY, baseX1, baseY1, baseX2, baseY2, delay: i * 0.3 };
  });

  return (
    <div
      className={cn("absolute inset-0 pointer-events-none overflow-hidden", className)}
      aria-hidden="true"
      style={{ opacity }}
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          <radialGradient id="rayGrad" cx="50%" cy="0%" r="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.25" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </radialGradient>
        </defs>

        {rays.map((ray, i) => (
          <polygon
            key={i}
            points={`${ray.tipX},${ray.tipY} ${ray.baseX1},${ray.baseY1} ${ray.baseX2},${ray.baseY2}`}
            fill="url(#rayGrad)"
            className="animate-projector"
            style={{ animationDelay: `${ray.delay}s` }}
          />
        ))}
      </svg>
    </div>
  );
}
