"use client";

import dynamic from "next/dynamic";
import FilmReel from "@/components/layout/FilmReel";
import FloatingNav from "@/components/layout/FloatingNav";
import ShareStoryTag from "@/components/layout/ShareStoryTag";
import Noise from "@/components/reactbits/Noise";
import HeroSection from "@/components/sections/HeroSection";

// All chapters are client components that rely on GSAP/DOM.
// Dynamic imports with ssr:false prevent hydration mismatches on scroll-pinned layouts.
const Chapter01 = dynamic(() => import("@/components/chapters/Chapter01"), { ssr: false });
const Chapter02 = dynamic(() => import("@/components/chapters/Chapter02"), { ssr: false });
const Chapter03 = dynamic(() => import("@/components/chapters/Chapter03"), { ssr: false });
const Chapter04 = dynamic(() => import("@/components/chapters/Chapter04"), { ssr: false });
const Chapter05 = dynamic(() => import("@/components/chapters/Chapter05"), { ssr: false });
const Chapter06 = dynamic(() => import("@/components/chapters/Chapter06"), { ssr: false });
const ChapterPR  = dynamic(() => import("@/components/chapters/ChapterPR"),  { ssr: false });
const ChapterDub = dynamic(() => import("@/components/chapters/ChapterDub"), { ssr: false });
const Chapter07  = dynamic(() => import("@/components/chapters/Chapter07"),  { ssr: false });
const Chapter08 = dynamic(() => import("@/components/chapters/Chapter08"), { ssr: false });
const Chapter10 = dynamic(() => import("@/components/chapters/Chapter10"), { ssr: false });
const Chapter11 = dynamic(() => import("@/components/chapters/Chapter11"), { ssr: false });
const Chapter12 = dynamic(() => import("@/components/chapters/Chapter12"), { ssr: false });

export default function Home() {
  return (
    <main className="relative bg-background">
      {/* Animated film grain overlay (React Bits) */}
      <Noise opacity={0.045} />

      {/* Persistent left-edge film reel strip */}
      <FilmReel />

      {/* Top-right memory link */}
      <ShareStoryTag />

      {/* Right-edge chapter dot navigation */}
      <FloatingNav />

      {/* ── Opening Title Card ── */}
      <HeroSection />

      {/* ── Documentary Chapters ── */}
      <Chapter01 />
      <Chapter02 />
      <Chapter03 />
      <Chapter04 />
      <Chapter05 />
      <Chapter06 />
      <ChapterPR />
      <ChapterDub />
      <Chapter07 />
      <Chapter08 />
      <Chapter10 />
      <Chapter11 />
      <Chapter12 />
    </main>
  );
}
