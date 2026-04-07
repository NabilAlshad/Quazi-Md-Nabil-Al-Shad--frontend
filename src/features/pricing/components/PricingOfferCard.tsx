import Image from "next/image"

import { COUNTDOWN_TARGET_MS, PRICING_DIVIDER_BG } from "../constants/pricing.constants"
import { PRICING_CONTENT, PRICING_FEATURES } from "../data/pricing.data"
import { GradientBorderCard } from "./GradientBorderCard"
import { PricingTimeUnit } from "./PricingTimeUnit"
import { useCountdown } from "./useCountdown"

export function PricingOfferCard() {
  const countdown = useCountdown(COUNTDOWN_TARGET_MS)

  return (
    <GradientBorderCard
      innerClassName="bg-[#141417] p-8 flex flex-col gap-6"
      radius="14px"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-baseline gap-3">
          <span className="text-white text-[34px] sm:text-[40px] md:text-[48px] font-bold tracking-tight leading-none">
            $349
          </span>
          <span className="text-[#e05252] text-[14px] sm:text-[16px] md:text-[18px] font-medium line-through opacity-80">
            $500
          </span>
        </div>
        <span className="inline-flex items-center px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-[#1F73FF] text-white text-[11px] sm:text-[12px] md:text-[13px] font-semibold tracking-wide">
          {PRICING_CONTENT.discountTagText}
        </span>
      </div>

      <p className="text-[13px] text-white/50 flex flex-wrap items-center gap-1.5 -mt-2">
        <span>{PRICING_CONTENT.countdownLabel}</span>
        <PricingTimeUnit value={countdown.d} label="d" />
        <span className="text-white/30">:</span>
        <PricingTimeUnit value={countdown.h} label="h" />
        <span className="text-white/30">:</span>
        <PricingTimeUnit value={countdown.m} label="m" />
        <span className="text-white/30">:</span>
        <PricingTimeUnit value={countdown.s} label="s" />
      </p>

      <div className="w-full h-px" style={{ background: PRICING_DIVIDER_BG }} />

      <ul className="flex flex-col gap-1">
        {PRICING_FEATURES.map((feature) => (
          <li key={feature.bold} className="flex items-center gap-3">
            <Image
              src="/assets/icons/lesson-icon.svg"
              width={80}
              height={80}
              alt="feature"
              className="shrink-0 block"
            />
            <span className="text-[14px] mb-2 text-white/70 leading-relaxed">
              <span className="text-white font-medium">{feature.bold}</span>
              {feature.rest}
            </span>
          </li>
        ))}
      </ul>

      <button
        className="
          w-full mt-2 h-13 rounded-xl
          bg-[#1F73FF] hover:bg-[#3a87ff]
          text-white text-[15px] font-semibold
          transition-all duration-200
          shadow-[0_0_24px_rgba(31,115,255,0.35)]
          hover:shadow-[0_0_32px_rgba(31,115,255,0.5)]
          active:scale-[0.99]
        "
      >
        {PRICING_CONTENT.ctaText}
      </button>
    </GradientBorderCard>
  )
}
