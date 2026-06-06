"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface NoiseProps {
  className?: string;
  opacity?: number;
  /** Animation frame interval in ms. Lower = more animated grain. */
  refreshRate?: number;
}

/**
 * Canvas-based animated film grain overlay.
 * Fixed position, mix-blend-mode overlay, zero scroll cost.
 */
export default function Noise({
  className,
  opacity = 0.045,
  refreshRate = 80,
}: NoiseProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let raf: number;
    let lastTime = 0;

    const draw = (time: number) => {
      raf = requestAnimationFrame(draw);
      if (time - lastTime < refreshRate) return;
      lastTime = time;

      const { width, height } = canvas;
      const imageData = ctx.createImageData(width, height);
      const data = imageData.data;

      for (let i = 0; i < data.length; i += 4) {
        const value = (Math.random() * 255) | 0;
        data[i] = value;
        data[i + 1] = value;
        data[i + 2] = value;
        data[i + 3] = 255;
      }

      ctx.putImageData(imageData, 0, 0);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [refreshRate]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        "fixed inset-0 pointer-events-none z-[9998]",
        className
      )}
      style={{ opacity, mixBlendMode: "overlay" }}
    />
  );
}
