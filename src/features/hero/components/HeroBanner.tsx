import * as React from "react";
import { Badge, Text, Button, VideoPlayer } from "../../../shared/components/ui";
import {
  HERO_BLACK_OVERLAY_GRADIENT_DARK,
  HERO_BLACK_OVERLAY_GRADIENT_LIGHT,
  HERO_CENTER_GLOW_GRADIENT,
  HERO_LEFT_GLOW_GRADIENT,
  HERO_RIGHT_GLOW_GRADIENT,
  HERO_SCANLINES_GRADIENT_DARK,
  HERO_SCANLINES_GRADIENT_LIGHT,
} from "../constants/heroBannerGradients";
import { HERO_CONTENT } from "../data/hero.data";

export function HeroBanner() {
  return (
    <section
      id="overview"
      className="hero-banner relative w-full overflow-hidden bg-[#04133A] pt-16 md:pt-26 pb-20 md:pb-40"
    >
      
      <div className="hero-background-layers absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
        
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

        
        <div
          className="hero-glow-left absolute inset-0 w-full h-full"
          style={{
            background: HERO_LEFT_GLOW_GRADIENT,
          }}
        />

        
        <div
          className="hero-glow-right absolute inset-0 w-full h-full"
          style={{
            background: HERO_RIGHT_GLOW_GRADIENT,
          }}
        />

        
        <div
          className="hero-glow-center absolute inset-0 w-full h-full"
          style={{
            background: HERO_CENTER_GLOW_GRADIENT,
          }}
        />

        
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[rgba(31,115,255,0.8)] to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto px-5 md:px-6 flex flex-col items-center text-center">
        
        <Badge className="mb-6 md:mb-8" showDot={true} dotColor="#1F73FF">
          <span className="text-[12px] md:text-[13px] font-medium tracking-wide">
            {HERO_CONTENT.badgeText}
          </span>
        </Badge>

        
        <Text
          variant="h1"
          as="h1"
          className="hero-headline text-white max-w-200 text-center mb-4 md:mb-5 text-[32px] sm:text-5xl md:text-6xl lg:text-[64px] leading-[1.2] font-medium tracking-tight"
        >
          {HERO_CONTENT.heading.firstLine} <br className="hidden sm:block" />
          {HERO_CONTENT.heading.secondLine}
        </Text>

        
        <Text
          variant="body"
          className="hero-subheadline text-[#999999] max-w-140 text-center mb-8 md:mb-10 text-[15px] md:text-[17px] leading-relaxed px-2"
        >
          {HERO_CONTENT.description.firstLine}{" "}
          <br className="hidden sm:block" />
          {HERO_CONTENT.description.secondLine}
        </Text>

        
        <div className="flex flex-col sm:flex-row items-center gap-3 mb-12 md:mb-16 w-full max-w-90 sm:max-w-none sm:w-auto">
          <Button
            variant="default"
            className="w-full sm:w-auto rounded-[12px] px-8 h-12.5 md:h-13 text-[15px] font-semibold bg-primary text-white hover:bg-primary/90 transition-transform hover:scale-[1.02]"
          >
            {HERO_CONTENT.buttons.primary}
          </Button>
          <Button
            variant="secondary"
            className="hero-secondary-cta w-full sm:w-auto rounded-[12px] px-8 h-12.5 md:h-13 text-[15px] font-semibold bg-[#1C1C1E] text-white hover:bg-[#2C2C2E] border border-white/5 transition-transform hover:scale-[1.02]"
          >
            {HERO_CONTENT.buttons.secondary}
          </Button>
        </div>

        
        <div className="w-full max-w-256 relative mx-auto px-0 sm:px-0">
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
