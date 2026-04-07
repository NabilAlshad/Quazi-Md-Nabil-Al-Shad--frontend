"use client"

import * as React from "react"
import { Badge, Text } from "../../shared/components/ui"
import Image from "next/image"
import { Play, ChevronLeft, ChevronRight } from "lucide-react"
import { useRef, useCallback } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { TESTIMONIAL_SLIDES } from "./testimonials.data"

/** Triple the slides so infinite scroll never hits an edge */
const BASE_COUNT = TESTIMONIAL_SLIDES.length
const SLIDES = [...TESTIMONIAL_SLIDES, ...TESTIMONIAL_SLIDES, ...TESTIMONIAL_SLIDES]
const OFFSET = BASE_COUNT // start in the middle copy

const CARD_W = 280   // px
const CARD_GAP = 20  // px — matches gap-5

export function TestimonialsSection() {
  const trackRef  = useRef<HTMLDivElement>(null)
  const indexRef  = useRef(OFFSET) // current logical index (starts in middle)

  /** ─── Initial position: sit in the middle copy ─── */
  useGSAP(() => {
    if (!trackRef.current) return
    gsap.set(trackRef.current, {
      x: -(OFFSET * (CARD_W + CARD_GAP)),
    })
  }, [])

  /** ─── Slide helper ─── */
  const slideTo = useCallback((newIndex: number, instant = false) => {
    if (!trackRef.current) return
    indexRef.current = newIndex
    gsap.to(trackRef.current, {
      x: -(newIndex * (CARD_W + CARD_GAP)),
      duration: instant ? 0 : 0.55,
      ease: "power3.out",
      onComplete: () => {
        // After animation, if we've drifted to the first or last copy, jump silently back to middle copy
        if (newIndex <= 0) {
          const corrected = newIndex + BASE_COUNT
          indexRef.current = corrected
          gsap.set(trackRef.current, { x: -(corrected * (CARD_W + CARD_GAP)) })
        } else if (newIndex >= SLIDES.length - 1) {
          const corrected = newIndex - BASE_COUNT
          indexRef.current = corrected
          gsap.set(trackRef.current, { x: -(corrected * (CARD_W + CARD_GAP)) })
        }
      },
    })
  }, [])

  const next = () => slideTo(indexRef.current + 1)
  const prev = () => slideTo(indexRef.current - 1)

  return (
    <section id="testimonials" className="w-full bg-black py-16 md:py-24 lg:py-32 font-sans overflow-hidden">
      <div className="container mx-auto px-6 max-w-[1280px]">

        {/* ── Header ──────────────────────────────── */}
        <div className="flex flex-col items-center mb-24">
          <Badge className="mb-6" showDot dotColor="#1F73FF">
            <span className="text-[13px] font-medium tracking-wide">Testimonials</span>
          </Badge>
          <Text
            variant="h2"
            as="h2"
            className="text-center text-[30px] sm:text-4xl md:text-5xl leading-[1.1] font-normal tracking-tight text-white/95"
          >
            Real Results from<br />Real People
          </Text>
        </div>

        {/* ── Controls row ─────────────────────────── */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <h3 className="text-white text-[20px] md:text-[22px] font-medium">
            Join with 5K other students
          </h3>
          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 active:scale-95 transition-all group"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" />
            </button>
            <button
              onClick={next}
              className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 active:scale-95 transition-all group"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" />
            </button>
          </div>
        </div>

        {/* ── Carousel ─────────────────────────────── */}
        <div
          className="overflow-hidden"
          style={{ marginRight: "calc(-1 * (100vw - 100%))", paddingRight: "calc(100vw - 100%)" }}
        >
          <div
            ref={trackRef}
            className="flex"
            style={{ gap: `${CARD_GAP}px` }}
          >
            {SLIDES.map((slide, i) => (
              <div
                key={i}
                style={{ width: `${CARD_W}px`, minWidth: `${CARD_W}px` }}
                className="h-[380px] shrink-0"
              >
                {slide.type === "text" ? (
                  /* ── Text card ── */
                  <div className="w-full h-full bg-[#0f0f11] border border-white/[0.06] rounded-2xl p-6 flex flex-col justify-between">
                    <div className="flex flex-col gap-4">
                      <div className="w-11 h-11 rounded-full overflow-hidden relative shrink-0">
                        <Image src={slide.avatar} alt={slide.name} fill className="object-cover" />
                      </div>
                      <p className="text-[14px] text-[#9b9ba8] leading-[1.65]">
                        {slide.text}
                      </p>
                    </div>
                    <div className="mt-4">
                      <h4 className="text-white text-[14px] font-semibold">{slide.name}</h4>
                      <p className="text-[12px] text-[#6b6b78] mt-0.5">{slide.role}</p>
                    </div>
                  </div>
                ) : (
                  /* ── Video card ── */
                  <div className="w-full h-full relative rounded-2xl overflow-hidden group cursor-pointer">
                    <Image
                      src={slide.bgImage!}
                      alt={slide.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/75" />

                    {/* avatar top-left */}
                    <div className="absolute top-5 left-5">
                      <div className="w-11 h-11 rounded-full overflow-hidden relative border border-white/20">
                        <Image src={slide.avatar} alt={slide.name} fill className="object-cover" />
                      </div>
                    </div>

                    {/* play button center */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-[52px] h-[52px] rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <Play className="w-5 h-5 text-black ml-0.5 fill-black" />
                      </div>
                    </div>

                    {/* name bottom-left */}
                    <div className="absolute bottom-5 left-5">
                      <h4 className="text-white text-[14px] font-semibold leading-tight">{slide.name}</h4>
                      <p className="text-[12px] text-white/60 mt-0.5">{slide.role}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
