"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import BlurText from "@/components/reactbits/BlurText";
import LightRays from "@/components/reactbits/LightRays";
import Particles from "@/components/reactbits/Particles";

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const section = sectionRef.current;
    const portrait = portraitRef.current;
    const text = textRef.current;
    if (!section || !portrait || !text) return;

    // Pin hero for 100% extra scroll travel before releasing to Ch01
    ScrollTrigger.create({
      trigger: section,
      pin: true,
      start: "top top",
      end: "+=100%",
      scrub: 1.5,
    });

    // Portrait: drifts right and fades as we scroll away
    gsap.to(portrait, {
      x: 80,
      opacity: 0,
      ease: "power2.in",
      scrollTrigger: {
        trigger: section,
        start: "+=50%",
        end: "+=100%",
        scrub: 1.5,
      },
    });

    // Text: lifts and fades out
    gsap.to(text, {
      y: -60,
      opacity: 0,
      ease: "power2.in",
      scrollTrigger: {
        trigger: section,
        start: "+=50%",
        end: "+=100%",
        scrub: 1.5,
      },
    });

    // Scroll hint bounces then disappears
    gsap.to(scrollHintRef.current, {
      opacity: 0,
      scrollTrigger: {
        trigger: section,
        start: "+=15%",
        end: "+=30%",
        scrub: 1,
      },
    });
  }, { scope: sectionRef });

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-screen overflow-hidden bg-background"
    >
      {/* Subtle projector light from top-left */}
      <LightRays
        originX={20}
        originY={-5}
        beams={4}
        spread={40}
        opacity={0.5}
        color="#C9A96E"
      />

      {/* Floating dust motes */}
      <Particles count={35} color="#C9A96E" speed={0.2} />

      {/* ── Portrait — exact right 50% ── */}
      <div
        ref={portraitRef}
        className="absolute inset-y-0 right-0 w-1/2 will-change-transform"
        style={{
          backgroundImage: "url('/portraits/portrait.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Thin left-edge blend into text area */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
        {/* Bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* ── Text — left side ── */}
      <div
        ref={textRef}
        className="relative z-20 h-full flex flex-col justify-center pl-12 md:pl-20 w-full md:w-1/2 pr-8"
      >
        {/* Opening title label */}
        <p className="font-inter text-gold/50 text-[10px] tracking-[0.55em] uppercase mb-8">
          A Documentary
        </p>

        {/* Name */}
        <h1 className="font-playfair leading-[1.0] tracking-tight">
          <BlurText
            text="Inampudi"
            blur={16}
            stagger={0.06}
            delay={0.3}
            duration={1.0}
            className="block text-paper text-5xl md:text-6xl lg:text-7xl"
          />
          <BlurText
            text="Arjuna Rao"
            blur={16}
            stagger={0.06}
            delay={0.7}
            duration={1.0}
            className="block text-gold text-5xl md:text-6xl lg:text-7xl mt-1"
          />
        </h1>

        {/* Gold rule */}
        <div className="flex items-center gap-3 my-7">
          <span className="block w-10 h-px bg-gold" />
          <span className="block w-1.5 h-1.5 rounded-full bg-gold" />
          <span className="block w-4 h-px bg-gold/40" />
        </div>

        {/* Tagline */}
        <BlurText
          text="A Life Dedicated To Cinema."
          blur={10}
          stagger={0.04}
          delay={1.1}
          duration={0.9}
          className="font-playfair italic text-paper/70 text-xl md:text-2xl leading-snug block"
        />

        {/* Birth detail */}
        <BlurText
          text="Born 8 August, 1948 · Andhra Pradesh"
          blur={6}
          stagger={0.025}
          delay={1.6}
          duration={0.7}
          className="font-inter text-cinema-gray/80 text-xs tracking-[0.25em] uppercase mt-4 block"
        />

        {/* Roles — small caps list */}
        <div className="mt-8 flex flex-wrap gap-x-3 gap-y-1">
          {["Technician", "Photographer", "Journalist", "Critic", "Mentor", "President"].map((role, i) => (
            <BlurText
              key={role}
              text={role}
              blur={5}
              stagger={0.02}
              delay={1.9 + i * 0.1}
              duration={0.5}
              className="font-inter text-cinema-gray/70 text-[10px] tracking-[0.35em] uppercase block"
            />
          ))}
        </div>
      </div>

      {/* ── Scroll hint ── */}
      <div
        ref={scrollHintRef}
        className="absolute bottom-10 left-12 md:left-20 z-30 flex items-center gap-3"
      >
        <div className="flex flex-col gap-1">
          <span className="block w-px h-8 bg-gold/30 mx-auto animate-pulse" />
          <span className="block w-px h-4 bg-gold/15 mx-auto" />
        </div>
        <span className="font-inter text-cinema-gray/75 text-[9px] tracking-[0.5em] uppercase">
          Scroll to begin
        </span>
      </div>

      {/* Nandi Award badge — bottom right */}
      <div className="absolute bottom-10 right-8 z-30 text-right">
        <p className="font-inter text-gold/75 text-[9px] tracking-[0.35em] uppercase leading-relaxed">
          Nandi Award<br />Best Film Critic
        </p>
      </div>

      {/* Bottom fade to Chapter01 */}
      <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-background to-transparent z-40 pointer-events-none" />
    </section>
  );
}
