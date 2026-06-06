"use client";

import { useRef, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface CountUpProps {
  to: number;
  from?: number;
  duration?: number;
  delay?: number;
  separator?: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
  once?: boolean;
  onEnd?: () => void;
}

function formatNumber(
  value: number,
  separator: string,
  decimals: number,
  prefix: string,
  suffix: string
): string {
  const fixed = value.toFixed(decimals);
  const [int, dec] = fixed.split(".");
  const withSep = int.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
  return `${prefix}${withSep}${dec ? "." + dec : ""}${suffix}`;
}

export default function CountUp({
  to,
  from = 0,
  duration = 2,
  delay = 0,
  separator = "",
  prefix = "",
  suffix = "",
  decimals = 0,
  className,
  once = true,
  onEnd,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(from);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          if (once) observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [once]);

  useEffect(() => {
    if (!started) return;

    let startTime: number | null = null;
    let raf: number;

    const tick = (timestamp: number) => {
      if (!startTime) startTime = timestamp + delay * 1000;
      const elapsed = Math.max(0, timestamp - startTime);
      const progress = Math.min(elapsed / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setValue(from + (to - from) * eased);

      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setValue(to);
        onEnd?.();
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, from, to, duration, delay, onEnd]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {formatNumber(value, separator, decimals, prefix, suffix)}
    </span>
  );
}
