"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { cn } from "@/lib/utils";

interface ScrollStackProps {
  items: ReactNode[];
  className?: string;
  itemClassName?: string;
  /** Vertical offset between stacked items in px */
  stackOffset?: number;
}

interface StackItemProps {
  item: ReactNode;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  stackOffset: number;
  itemClassName?: string;
}

function StackItem({ item, index, total, scrollYProgress, stackOffset, itemClassName }: StackItemProps) {
  const start = index / total;
  const end = (index + 1) / total;

  const y = useTransform(scrollYProgress, [start, end], [index * stackOffset, 0]);
  const opacity = useTransform(scrollYProgress, [start, Math.min(end, 1)], [0.4, 1]);
  const scale = useTransform(scrollYProgress, [start, end], [0.96, 1]);

  return (
    <motion.div
      style={{ y, opacity, scale, zIndex: index }}
      className={cn("absolute inset-0 will-change-transform", itemClassName)}
    >
      {item}
    </motion.div>
  );
}

/**
 * Overlapping card stack — items reveal on scroll with depth layering.
 * Used for the newspaper stack in Chapter 06.
 */
export default function ScrollStack({
  items,
  className,
  itemClassName,
  stackOffset = 20,
}: ScrollStackProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  return (
    <div
      ref={containerRef}
      className={cn("relative", className)}
      style={{ height: `${items.length * 120}px` }}
    >
      <div className="sticky top-20">
        {items.map((item, i) => (
          <StackItem
            key={i}
            item={item}
            index={i}
            total={items.length}
            scrollYProgress={scrollYProgress}
            stackOffset={stackOffset}
            itemClassName={itemClassName}
          />
        ))}
      </div>
    </div>
  );
}
