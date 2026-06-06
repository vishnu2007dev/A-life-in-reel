"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type ScrollTriggerVars = Parameters<typeof ScrollTrigger.create>[0];

/**
 * Declarative ScrollTrigger hook. Automatically cleans up on unmount.
 *
 * @example
 * const ref = useRef<HTMLDivElement>(null);
 * useScrollTrigger(ref, {
 *   start: "top 80%",
 *   onEnter: () => gsap.to(ref.current, { opacity: 1 }),
 * });
 */
export function useScrollTrigger(
  triggerRef: React.RefObject<Element | null>,
  vars: Omit<ScrollTriggerVars, "trigger"> & {
    trigger?: ScrollTriggerVars["trigger"];
  }
) {
  const stRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const el = triggerRef.current;
    if (!el) return;

    stRef.current = ScrollTrigger.create({
      trigger: el,
      ...vars,
    });

    return () => {
      stRef.current?.kill();
      stRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return stRef;
}

/**
 * Pin + scrub helper. Returns a ref to attach to the section container.
 * The section is pinned for `scrollLength` pixels of scroll distance.
 */
export function usePinnedSection(
  scrollLength: number = typeof window !== "undefined" ? window.innerHeight * 2 : 1400
) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const st = ScrollTrigger.create({
      trigger: section,
      pin: true,
      start: "top top",
      end: `+=${scrollLength}`,
      scrub: 1,
    });

    return () => st.kill();
  }, [scrollLength]);

  return sectionRef;
}

/**
 * Fires once when the element enters the viewport.
 */
export function useOnEnter(
  ref: React.RefObject<Element | null>,
  callback: () => void,
  start = "top 80%"
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const st = ScrollTrigger.create({
      trigger: el,
      start,
      once: true,
      onEnter: callback,
    });

    return () => st.kill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
