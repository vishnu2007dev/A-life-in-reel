"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useLenis } from "@/components/providers/LenisProvider";
import { CHAPTERS } from "@/data/story";
import { cn } from "@/lib/utils";

function getActiveChapterIndex(): number {
  const marker = window.innerHeight * 0.45;
  let active = 0;
  let closest = Infinity;

  CHAPTERS.forEach(({ id }, index) => {
    const el = document.getElementById(id);
    if (!el) return;

    const rect = el.getBoundingClientRect();

    if (rect.top <= marker && rect.bottom >= marker) {
      active = index;
      closest = 0;
      return;
    }

    const dist = Math.min(
      Math.abs(rect.top - marker),
      Math.abs(rect.bottom - marker)
    );

    if (dist < closest) {
      closest = dist;
      active = index;
    }
  });

  return active;
}

export default function FloatingNav() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);
  const lenis = useLenis();
  const triggersRef = useRef<ScrollTrigger[]>([]);

  const updateActive = useCallback(() => {
    const next = getActiveChapterIndex();
    setActiveIndex((prev) => (prev !== next ? next : prev));
  }, []);

  const scrollToChapter = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;

      if (lenis) {
        lenis.scrollTo(el, { offset: 0, duration: 1.2 });
      } else {
        el.scrollIntoView({ behavior: "smooth" });
      }
    },
    [lenis]
  );

  useEffect(() => {
    setMounted(true);

    let disposed = false;
    let retryTimer: ReturnType<typeof setTimeout>;

    const cleanup = () => {
      disposed = true;
      clearTimeout(retryTimer);
      triggersRef.current.forEach((t) => t.kill());
      triggersRef.current = [];
    };

    const setup = () => {
      if (disposed) return;

      const ready = CHAPTERS.every(({ id }) => document.getElementById(id));
      if (!ready) {
        retryTimer = setTimeout(setup, 150);
        return;
      }

      triggersRef.current.forEach((t) => t.kill());
      triggersRef.current = [];

      const showTrigger = ScrollTrigger.create({
        trigger: "#chapter-01",
        start: "top 60%",
        onEnter: () => setVisible(true),
        onLeaveBack: () => setVisible(false),
      });
      triggersRef.current.push(showTrigger);

      const tracker = ScrollTrigger.create({
        start: 0,
        end: "max",
        invalidateOnRefresh: true,
        onUpdate: updateActive,
      });
      triggersRef.current.push(tracker);

      updateActive();
      ScrollTrigger.refresh();
    };

    setup();

    const refreshTimer = setTimeout(() => {
      if (!disposed) {
        ScrollTrigger.refresh();
        updateActive();
      }
    }, 800);

    const lateRefresh = setTimeout(() => {
      if (!disposed) {
        ScrollTrigger.refresh();
        updateActive();
      }
    }, 2000);

    return () => {
      cleanup();
      clearTimeout(refreshTimer);
      clearTimeout(lateRefresh);
    };
  }, [updateActive]);

  return (
    <nav
      aria-label="Chapter navigation"
      className={cn(
        "fixed right-5 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-[10px] transition-opacity duration-700",
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      )}
    >
      {CHAPTERS.map(({ id, number, title }, index) => {
        const isActive = mounted && index === activeIndex;

        return (
          <button
            key={id}
            onClick={() => scrollToChapter(id)}
            title={`Chapter ${number} — ${title}`}
            aria-label={`Go to Chapter ${number}: ${title}`}
            {...(isActive ? { "aria-current": "true" as const } : {})}
            className="relative group flex items-center justify-end gap-2 transition-all duration-300 focus-visible:outline-none"
          >
            <span
              className={cn(
                "absolute right-5 whitespace-nowrap font-inter text-[10px] tracking-[0.2em] uppercase transition-all duration-300",
                "opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 pointer-events-none",
                isActive ? "text-gold" : "text-paper/60"
              )}
            >
              {number}
            </span>

            <span
              className={cn(
                "block rounded-full transition-all duration-300",
                isActive
                  ? "w-2 h-2 bg-gold"
                  : "w-1.5 h-1.5 bg-paper/25 group-hover:bg-paper/50"
              )}
            />
          </button>
        );
      })}
    </nav>
  );
}
