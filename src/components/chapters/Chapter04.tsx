"use client";

import { useRef } from "react";
import Script from "next/script";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import ChapterTitle from "@/components/ui/ChapterTitle";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import { CH04 } from "@/data/story";

/* Teach TypeScript about the <model-viewer> web component */
declare global {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        src?: string;
        alt?: string;
        "auto-rotate"?: boolean | string;
        "camera-controls"?: boolean | string;
        "shadow-intensity"?: string;
        exposure?: string;
        "environment-image"?: string;
        "rotation-per-second"?: string;
        style?: React.CSSProperties;
        className?: string;
      };
    }
  }
}

export default function Chapter04() {
  const sectionRef    = useRef<HTMLDivElement>(null);
  const milestonesRef = useRef<HTMLDivElement[]>([]);
  const modelRef      = useRef<HTMLElement>(null);

  useGSAP(() => {
    const section = sectionRef.current;
    if (!section) return;

    ScrollTrigger.create({
      trigger: section,
      pin: true,
      start: "top top",
      end: "+=400%",
      scrub: 1,
      onUpdate: (self) => {
        // Rotate camera 0° → 360° as user scrolls through the pin
        const degrees = self.progress * 360;
        const model = modelRef.current;
        if (model) {
          model.setAttribute("camera-orbit", `${degrees}deg 75deg 11m`);
        }

        // Reveal milestones at specific progress thresholds
        CH04.milestones.forEach((milestone, i) => {
          const el = milestonesRef.current[i];
          if (!el) return;
          if (self.progress >= milestone.progress - 0.05) {
            gsap.to(el, { opacity: 1, y: 0, duration: 0.4 });
          } else {
            gsap.to(el, { opacity: 0, y: 20, duration: 0.2 });
          }
        });
      },
    });
  }, { scope: sectionRef });

  return (
    <>
      {/* model-viewer web component script — loads once */}
      <Script
        type="module"
        src="https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js"
        strategy="lazyOnload"
      />

      <section
        id="chapter-04"
        ref={sectionRef}
        className="relative h-screen bg-background chapter-section"
        style={{ overflow: "hidden" }}
      >
        <div className="absolute inset-0 flex flex-col lg:flex-row">

          {/* LEFT — 3D camera model */}
          <div className="relative flex-1 lg:w-1/2 h-1/2 lg:h-full bg-cinema-dark">
            {/* Gold grid */}
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.04]"
              style={{
                backgroundImage:
                  "linear-gradient(#C9A96E 1px, transparent 1px), linear-gradient(90deg, #C9A96E 1px, transparent 1px)",
                backgroundSize: "60px 60px",
              }}
            />

            {/* model-viewer */}
            <model-viewer
              ref={modelRef as React.Ref<HTMLElement>}
              src="/models/vintage-camera.glb"
              alt="Vintage film camera"
              camera-orbit="0deg 75deg 11m"
              shadow-intensity="1.2"
              exposure="0.8"
              style={{
                width: "100%",
                height: "100%",
                background: "transparent",
              }}
            />

            {/* Subtle radial glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at 50% 50%, rgba(201,169,110,0.06) 0%, transparent 65%)",
              }}
            />
          </div>

          {/* RIGHT — text */}
          <div className="flex-1 lg:w-1/2 h-1/2 lg:h-full flex flex-col justify-center px-8 md:px-16 py-12">
            {/* ChapterTitle already shows "Chapter 04" so no separate ChapterMarker needed */}
            <ChapterTitle number="04" title="The Apprentice" />

            <p className="mt-6 font-inter text-cinema-gray text-base leading-relaxed max-w-md">
              A camera is not merely a machine. It is a way of seeing.
              He learned to look at the world through a lens.
            </p>

            <div className="mt-10 space-y-6">
              {CH04.milestones.map((milestone, i) => (
                <div
                  key={i}
                  ref={(el) => { if (el) milestonesRef.current[i] = el; }}
                  className="flex items-start gap-4 opacity-0"
                  style={{ transform: "translateY(20px)", willChange: "opacity, transform" }}
                >
                  <span className="flex-shrink-0 w-6 h-6 rounded-full border border-gold/40 flex items-center justify-center mt-0.5">
                    <span className="font-mono text-gold text-[10px]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <p className="font-playfair italic text-paper/80 text-lg leading-snug whitespace-pre-line">
                    {milestone.text}
                  </p>
                </div>
              ))}
            </div>

            <AnimatedContent delay={0.3} direction="up" className="mt-10">
              <p className="font-inter text-gold/55 text-xs tracking-[0.3em] uppercase leading-relaxed">
                {CH04.guruLine}
              </p>
            </AnimatedContent>
          </div>
        </div>
      </section>
    </>
  );
}
