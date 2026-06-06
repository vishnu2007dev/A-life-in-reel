"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import ChapterMarker from "@/components/layout/ChapterMarker";
import BlurText from "@/components/reactbits/BlurText";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import ScrollReveal from "@/components/reactbits/ScrollReveal";
import { CH02 } from "@/data/story";

export default function Chapter02() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef      = useRef<HTMLDivElement>(null);
  const nameRef    = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const section = sectionRef.current;
    const bg      = bgRef.current;
    const name    = nameRef.current;
    if (!section || !bg || !name) return;

    // Pin the section so it stays on screen while reading
    ScrollTrigger.create({
      trigger: section,
      pin: true,
      start: "top top",
      end: "+=200%",
      scrub: false,
    });

    // Slow upward drift on decorative background text during pin
    gsap.to(bg, {
      y: -60,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=200%",
        scrub: true,
      },
    });

    // Pen name glows in on entry
    gsap.fromTo(
      name,
      { opacity: 0, scale: 0.94, filter: "blur(8px)" },
      {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        duration: 1.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
        },
      }
    );
  }, { scope: sectionRef });

  return (
    <section
      id="chapter-02"
      ref={sectionRef}
      className="relative bg-background chapter-section pt-16 pb-10 md:pt-20 md:pb-12 pl-12 md:pl-20 pr-8 overflow-hidden"
    >
      {/* ── Decorative background layer ── */}
      <div
        ref={bgRef}
        className="absolute inset-0 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        {/* Huge Telugu script — faint watermark */}
        <span
          className="absolute font-playfair text-gold/[0.05] leading-none whitespace-nowrap"
          style={{ fontSize: "18vw", top: "0%", right: "-8%", fontStyle: "italic" }}
        >
          సౌదామిని
        </span>

        {/* Large cursive English — bottom left */}
        <span
          className="absolute font-script text-paper/[0.035] leading-none"
          style={{ fontSize: "12vw", bottom: "8%", left: "-2%" }}
        >
          Saudamini
        </span>

        {/* Mid-size floating Telugu — mid section */}
        <span
          className="absolute font-playfair italic text-gold/[0.06] leading-none"
          style={{ fontSize: "4vw", top: "48%", left: "38%" }}
        >
          సౌదామిని
        </span>

        {/* Small cursive repetitions */}
        <span
          className="absolute font-script text-paper/[0.04] leading-none"
          style={{ fontSize: "2.5vw", top: "22%", right: "15%" }}
        >
          Saudamini
        </span>
        <span
          className="absolute font-script text-gold/[0.05] leading-none"
          style={{ fontSize: "1.8vw", top: "65%", right: "28%" }}
        >
          సౌదామిని
        </span>
        <span
          className="absolute font-script text-paper/[0.03] leading-none"
          style={{ fontSize: "2vw", bottom: "25%", left: "42%" }}
        >
          Saudamini
        </span>

        {/* Ink bleed radial glow */}
        <div
          className="absolute rounded-full pointer-events-none"
          style={{
            width: "60vw",
            height: "60vw",
            top: "5%",
            right: "-10%",
            background: "radial-gradient(circle, rgba(201,169,110,0.04) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* ── Main content — full-width two-column ── */}
      <div className="relative z-10 w-full max-w-7xl">

        {/* Top row: chapter marker + title */}
        <AnimatedContent delay={0.1} direction="up">
          <ChapterMarker number="02" />
        </AnimatedContent>

        <h2 className="mt-6 font-playfair text-5xl md:text-6xl text-paper leading-[1.05] tracking-tight">
          <BlurText text="The Secret Writer." stagger={0.04} delay={0.15} blur={12} duration={0.9} />
        </h2>

        {/* Two-column split */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* Left — pen name */}
          <div ref={nameRef}>
            <p className="font-inter text-[10px] tracking-[0.5em] uppercase text-gold/50 mb-4">
              Pen Name
            </p>

            <p
              className="font-script text-gold leading-none"
              style={{
                fontSize: "clamp(3.5rem, 8vw, 6.5rem)",
                textShadow: "0 0 120px rgba(201,169,110,0.2), 0 0 40px rgba(201,169,110,0.1)",
              }}
            >
              Saudamini
            </p>

            <p
              className="font-playfair text-gold/45 mt-3 leading-none"
              style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.8rem)" }}
            >
              సౌదామిని
            </p>

            {/* Pull quote on left at bottom */}
            <ScrollReveal delay={0.4} className="mt-7">
              <blockquote className="border-l-2 border-gold/35 pl-6">
                <p className="font-playfair italic text-paper/40 text-lg md:text-xl leading-relaxed">
                  &ldquo;{CH02.caption}&rdquo;
                </p>
              </blockquote>
            </ScrollReveal>

            <AnimatedContent delay={0.5} direction="up" className="mt-8">
              <span className="font-inter text-gold/50 text-[10px] tracking-[0.5em] uppercase">
                {CH02.era}
              </span>
            </AnimatedContent>
          </div>

          {/* Right — narrative */}
          <div className="space-y-4 pt-2 pr-8 md:pr-16 lg:pr-24">
            {CH02.story.map((line, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <p className="font-inter text-paper/62 text-base md:text-lg leading-relaxed">
                  {line.includes("Saudamini") ? (
                    <>
                      {line.split("Saudamini")[0]}
                      <span className="font-script text-gold/85 text-xl">Saudamini</span>
                      {line.split("Saudamini")[1]}
                    </>
                  ) : line.includes("Jada Kuppelu") ? (
                    <>
                      {line.split("Jada Kuppelu")[0]}
                      <span className="font-playfair italic text-gold/80">Jada Kuppelu</span>
                      <span className="font-playfair text-gold/40 text-sm ml-1">
                        ({CH02.jadaKuppelu})
                      </span>
                      {line.split("Jada Kuppelu")[1]}
                    </>
                  ) : (
                    line
                  )}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
