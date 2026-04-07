import * as React from "react";
import { Badge, Text, Button, VideoPlayer } from "../../shared/components/ui";
import {
  HERO_BLACK_OVERLAY_GRADIENT_DARK,
  HERO_BLACK_OVERLAY_GRADIENT_LIGHT,
  HERO_CENTER_GLOW_GRADIENT,
  HERO_LEFT_GLOW_GRADIENT,
  HERO_RIGHT_GLOW_GRADIENT,
  HERO_SCANLINES_GRADIENT_DARK,
  HERO_SCANLINES_GRADIENT_LIGHT,
} from "./constants/heroBannerGradients";

export function HeroBanner() {
  return (
    <section
      id="overview"
      className="hero-banner relative w-full overflow-hidden bg-[#04133A] pt-16 md:pt-[104px] pb-20 md:pb-[160px]"
    >
      {/* Scanlines + Glow Background */}
      <div className="hero-background-layers absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
        {/* Layer 1: Fine blue scanlines — full height but masked by black overlay above */}
        <div
          className="hero-scanlines hero-scanlines-dark absolute inset-0 w-full h-full"
          style={{
            background: HERO_SCANLINES_GRADIENT_DARK,
          }}
        />
        <div
          className="hero-scanlines hero-scanlines-light absolute inset-0 w-full h-full"
          style={{
            background: HERO_SCANLINES_GRADIENT_LIGHT,
          }}
        />

        {/* Layer 2: Black overlay — solid black top fading to transparent at ~65%, reveals scanlines only in lower portion */}
        <div
          className="hero-black-overlay hero-black-overlay-dark absolute inset-0 w-full h-full"
          style={{
            background: HERO_BLACK_OVERLAY_GRADIENT_DARK,
          }}
        />
        <div
          className="hero-black-overlay hero-black-overlay-light absolute inset-0 w-full h-full"
          style={{
            background: HERO_BLACK_OVERLAY_GRADIENT_LIGHT,
          }}
        />

        {/* Layer 3: Blue glow — left side, pushed to bottom half only */}
        <div
          className="hero-glow-left absolute inset-0 w-full h-full"
          style={{
            background: HERO_LEFT_GLOW_GRADIENT,
          }}
        />

        {/* Layer 4: Blue glow — right side, pushed to bottom half only */}
        <div
          className="hero-glow-right absolute inset-0 w-full h-full"
          style={{
            background: HERO_RIGHT_GLOW_GRADIENT,
          }}
        />

        {/* Layer 4.5: Blue glow — center bottom to remove dark valley */}
        <div
          className="hero-glow-center absolute inset-0 w-full h-full"
          style={{
            background: HERO_CENTER_GLOW_GRADIENT,
          }}
        />

        {/* Layer 5: Bottom edge glow line */}
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[rgba(31,115,255,0.8)] to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto px-5 md:px-6 flex flex-col items-center text-center">
        {/* Promotion Badge */}
        <Badge className="mb-6 md:mb-8" showDot={true} dotColor="#1F73FF">
          <span className="text-[12px] md:text-[13px] font-medium tracking-wide">
            30% off until 4d : 2h : 41m : 17s
          </span>
        </Badge>

        {/* Headline */}
        <Text
          variant="h1"
          as="h1"
          className="hero-headline text-white max-w-[800px] text-center mb-4 md:mb-5 text-[36px] sm:text-5xl md:text-6xl lg:text-[64px] leading-[1.2] font-medium tracking-tight"
        >
          Master Focus & Get <br className="hidden sm:block" />
          More Done in Less Time
        </Text>

        {/* Subheadline */}
        <Text
          variant="body"
          className="hero-subheadline text-[#999999] max-w-[560px] text-center mb-8 md:mb-10 text-[15px] md:text-[17px] leading-relaxed px-2"
        >
          A step-by-step system to eliminate procrastination, train your{" "}
          <br className="hidden sm:block" />
          brain for deep work, and boost productivity effortlessly.
        </Text>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mb-12 md:mb-16 w-full max-w-[360px] sm:max-w-none sm:w-auto">
          <Button
            variant="default"
            className="w-full sm:w-auto rounded-[12px] px-8 h-[50px] md:h-[52px] text-[15px] font-semibold bg-primary text-white hover:bg-primary/90 transition-transform hover:scale-[1.02]"
          >
            Enroll now
          </Button>
          <Button
            variant="secondary"
            className="hero-secondary-cta w-full sm:w-auto rounded-[12px] px-8 h-[50px] md:h-[52px] text-[15px] font-semibold bg-[#1C1C1E] text-white hover:bg-[#2C2C2E] border border-white/5 transition-transform hover:scale-[1.02]"
          >
            Curriculum
          </Button>
        </div>

        {/* Video Player */}
        <div className="w-full max-w-[1024px] relative mx-auto px-0 sm:px-0">
          <div className="relative shadow-[0_0_80px_rgba(31,115,255,0.15)] rounded-[16px] md:rounded-[20px] overflow-hidden">
            <VideoPlayer
              poster="/assets/images/video-thumbnail.png"
              className="w-full h-auto aspect-video !rounded-[16px] md:!rounded-[20px] pointer-events-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
