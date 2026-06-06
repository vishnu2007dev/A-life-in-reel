"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  opacity: number;
  size: number;
  life: number;
  maxLife: number;
}

interface ParticlesProps {
  className?: string;
  count?: number;
  color?: string;
  minSize?: number;
  maxSize?: number;
  speed?: number;
}

/**
 * Floating dust mote particle canvas.
 * Creates a cinema atmosphere — slow, drifting particles of light.
 */
export default function Particles({
  className,
  count = 60,
  color = "#C9A96E",
  minSize = 1,
  maxSize = 2.5,
  speed = 0.3,
}: ParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const particles: Particle[] = Array.from({ length: count }, () =>
      createParticle(canvas.width, canvas.height, minSize, maxSize, speed)
    );

    let raf: number;

    const draw = () => {
      raf = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, i) => {
        p.life++;
        p.x += p.vx;
        p.y += p.vy;

        // Fade in / out based on life
        const halfLife = p.maxLife / 2;
        p.opacity =
          p.life < halfLife
            ? (p.life / halfLife) * 0.3
            : ((p.maxLife - p.life) / halfLife) * 0.3;

        // Respawn when dead or out of bounds
        if (p.life >= p.maxLife || p.x < 0 || p.x > canvas.width || p.y < 0) {
          particles[i] = createParticle(canvas.width, canvas.height, minSize, maxSize, speed);
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
      });

      ctx.globalAlpha = 1;
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [count, color, minSize, maxSize, speed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("absolute inset-0 w-full h-full pointer-events-none", className)}
    />
  );
}

function createParticle(
  width: number,
  height: number,
  minSize: number,
  maxSize: number,
  speed: number
): Particle {
  const maxLife = 200 + Math.random() * 300;
  return {
    x: Math.random() * width,
    y: height + Math.random() * 20,
    vx: (Math.random() - 0.5) * speed * 0.4,
    vy: -(Math.random() * speed + 0.1),
    opacity: 0,
    size: minSize + Math.random() * (maxSize - minSize),
    life: 0,
    maxLife,
  };
}
