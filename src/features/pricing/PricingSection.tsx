"use client"

import * as React from "react"
import { Badge } from "../../shared/components/ui"
import Image from "next/image"
import { PRICING_FEATURES, PRICING_BONUSES } from "./pricing.data"

/* ─── Shared border style ─────────────────────────────────────── */
const GRADIENT_BORDER_BG =
  "radial-gradient(61.03% 66.18% at 50% 50%, #2466F2 0%, rgba(36,102,242,0) 100%)"
const BOX_SHADOW = "0px 4px 32px 0px rgba(36,102,242,0.30)"

/* ─── Countdown hook ──────────────────────────────────────────── */
function useCountdown(targetMs: number) {
  const deadline = React.useRef(Date.now() + targetMs)
  const [remaining, setRemaining] = React.useState(targetMs)

  React.useEffect(() => {
    const tick = () => setRemaining(Math.max(0, deadline.current - Date.now()))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  const total = Math.floor(remaining / 1000)
  return {
    d: Math.floor(total / 86400),
    h: Math.floor(total / 3600) % 24,
    m: Math.floor(total / 60) % 60,
    s: total % 60,
  }
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <span className="inline-flex items-baseline gap-[3px]">
      <span className="text-white font-semibold tabular-nums">
        {String(value).padStart(2, "0")}
      </span>
      <span className="text-white/50 text-[13px]">{label}</span>
    </span>
  )
}

/* ─── Gradient border wrapper ─────────────────────────────────── */
function GradientBorderCard({
  children,
  className = "",
  innerClassName = "",
  radius = "16px",
}: {
  children: React.ReactNode
  className?: string
  innerClassName?: string
  radius?: string
}) {
  return (
    <div
      className={className}
      style={{
        background: GRADIENT_BORDER_BG,
        boxShadow: BOX_SHADOW,
        padding: "1px",
        borderRadius: radius,
      }}
    >
      <div
        className={innerClassName}
        style={{ borderRadius: `calc(${radius} - 1px)` }}
      >
        {children}
      </div>
    </div>
  )
}

/* ─── Main section ───────────────────────────────────────────── */
export function PricingSection() {
  const countdown = useCountdown((4 * 86400 + 2 * 3600 + 41 * 60 + 17) * 1000)

  return (
    <section id="pricing" className="w-full bg-black py-12 md:py-16 lg:py-24 font-sans">
      <div className="container mx-auto px-6 max-w-[1280px]">

        {/* ── Outer wrapper: radial-gradient border + shadow ── */}
        <GradientBorderCard
          innerClassName="bg-[#0d0d10] px-5 py-10 md:px-10 md:py-12 lg:px-14 lg:py-14"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            {/* ── LEFT COLUMN ────────────────────────────────── */}
            <div className="flex flex-col gap-6">
              <Badge showDot dotColor="#1F73FF" className="self-start">
                <span className="text-[13px] font-medium">Introducing</span>
              </Badge>

              <h2 className="text-white text-[24px] sm:text-[30px] md:text-[36px] lg:text-[40px] font-semibold leading-[1.15] tracking-tight">
                The Deep Work Blueprint
              </h2>

              <p className="text-[15px] text-white/50 leading-relaxed -mt-2">
                What extra you will get if you enroll now
              </p>

              <ul className="flex flex-col gap-2 mt-2">
                {PRICING_BONUSES.map((bonus, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Image
                      src="/assets/icons/lesson-icon.svg"
                      width={80}
                      height={80}
                      alt="plus"
                      className="shrink-0 block"
                    />
                    <span className="text-[14px] text-white/70 leading-relaxed">
                      <span className="text-white font-medium">{bonus.label}</span>{" "}
                      {bonus.description}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* ── RIGHT COLUMN: pricing card ─────────────────── */}
            <GradientBorderCard
              innerClassName="bg-[#141417] p-8 flex flex-col gap-6"
              radius="14px"
            >
              {/* Price row */}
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
                  30% off
                </span>
              </div>

              {/* Countdown */}
              <p className="text-[13px] text-white/50 flex flex-wrap items-center gap-1.5 -mt-2">
                <span>30% off until</span>
                <TimeUnit value={countdown.d} label="d" />
                <span className="text-white/30">:</span>
                <TimeUnit value={countdown.h} label="h" />
                <span className="text-white/30">:</span>
                <TimeUnit value={countdown.m} label="m" />
                <span className="text-white/30">:</span>
                <TimeUnit value={countdown.s} label="s" />
              </p>

              {/* Divider */}
              <div
                className="w-full h-px"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(36,102,242,0) 0%, #2466F2 50%, rgba(36,102,242,0) 100%)",
                }}
              />

              {/* Feature list */}
              <ul className="flex flex-col gap-1">
                {PRICING_FEATURES.map(({ bold, rest }, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Image
                      src="/assets/icons/lesson-icon.svg"
                      width={80}
                      height={80}
                      alt="feature"
                      className="shrink-0 block"
                    />
                    <span className="text-[14px] mb-2 text-white/70 leading-relaxed">
                      <span className="text-white font-medium">{bold}</span>
                      {rest}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                className="
                  w-full mt-2 h-[52px] rounded-xl
                  bg-[#1F73FF] hover:bg-[#3a87ff]
                  text-white text-[15px] font-semibold
                  transition-all duration-200
                  shadow-[0_0_24px_rgba(31,115,255,0.35)]
                  hover:shadow-[0_0_32px_rgba(31,115,255,0.5)]
                  active:scale-[0.99]
                "
              >
                Enroll now
              </button>
            </GradientBorderCard>

          </div>
        </GradientBorderCard>

      </div>
    </section>
  )
}
