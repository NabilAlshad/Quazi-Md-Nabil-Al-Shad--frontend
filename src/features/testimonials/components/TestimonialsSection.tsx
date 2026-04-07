"use client";

import * as React from "react";
import { useRef, useCallback } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
  BASE_COUNT,
  SLIDES,
  OFFSET,
  CARD_W,
  CARD_GAP,
} from "../constants/testimonials.constants";
import { TESTIMONIALS_CONTENT } from "../data/testimonials.data";
import { TestimonialsHeader } from "./TestimonialsHeader";
import { TestimonialsControls } from "./TestimonialsControls";
import { TestimonialCard } from "./TestimonialCard";

export function TestimonialsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(OFFSET);

  useGSAP(() => {
    if (!trackRef.current) return;
    gsap.set(trackRef.current, {
      x: -(OFFSET * (CARD_W + CARD_GAP)),
    });
  }, []);

  const slideTo = useCallback((newIndex: number, instant = false) => {
    if (!trackRef.current) return;
    indexRef.current = newIndex;
    gsap.to(trackRef.current, {
      x: -(newIndex * (CARD_W + CARD_GAP)),
      duration: instant ? 0 : 0.55,
      ease: "power3.out",
      onComplete: () => {
        if (newIndex <= 0) {
          const corrected = newIndex + BASE_COUNT;
          indexRef.current = corrected;
          gsap.set(trackRef.current, { x: -(corrected * (CARD_W + CARD_GAP)) });
        } else if (newIndex >= SLIDES.length - 1) {
          const corrected = newIndex - BASE_COUNT;
          indexRef.current = corrected;
          gsap.set(trackRef.current, { x: -(corrected * (CARD_W + CARD_GAP)) });
        }
      },
    });
  }, []);

  const next = () => slideTo(indexRef.current + 1);
  const prev = () => slideTo(indexRef.current - 1);

  return (
    <section
      id="testimonials"
      className="w-full bg-black py-16 md:py-24 lg:py-32 font-sans overflow-hidden"
    >
      <div className="container mx-auto px-6 max-w-320">
        <TestimonialsHeader
          badgeText={TESTIMONIALS_CONTENT.badgeText}
          headingLines={TESTIMONIALS_CONTENT.headingLines}
        />

        <TestimonialsControls
          joinText={TESTIMONIALS_CONTENT.joinText}
          onPrev={prev}
          onNext={next}
          previousAriaLabel={TESTIMONIALS_CONTENT.previousAriaLabel}
          nextAriaLabel={TESTIMONIALS_CONTENT.nextAriaLabel}
        />

        <div
          className="overflow-hidden"
          style={{
            marginRight: "calc(-1 * (100vw - 100%))",
            paddingRight: "calc(100vw - 100%)",
          }}
        >
          <div ref={trackRef} className="flex" style={{ gap: `${CARD_GAP}px` }}>
            {SLIDES.map((slide, i) => (
              <TestimonialCard key={i} slide={slide} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
