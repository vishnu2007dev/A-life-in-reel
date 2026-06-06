"use client";

import { useLenis as useLenisFromProvider } from "@/components/providers/LenisProvider";

/**
 * Returns the Lenis smooth-scroll instance.
 * Must be used within a LenisProvider subtree.
 *
 * @example
 * const lenis = useLenis();
 * lenis?.scrollTo("#chapter-06", { duration: 1.5 });
 */
export function useLenis() {
  return useLenisFromProvider();
}
