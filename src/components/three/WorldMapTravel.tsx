"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/utils";

interface WorldMapTravelProps {
  className?: string;
}

export default function WorldMapTravel({ className }: WorldMapTravelProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <div ref={ref} className={cn("relative w-full h-full flex items-center justify-center", className)}>
      <motion.div
        className="relative w-full"
        style={{ aspectRatio: "16 / 9" }}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <Image
          src="/maps/world-map-custom.png"
          alt="World map showing filming locations"
          fill
          className="object-contain"
          sizes="(max-width: 768px) 100vw, 480px"
          priority
          unoptimized
        />
      </motion.div>
    </div>
  );
}
