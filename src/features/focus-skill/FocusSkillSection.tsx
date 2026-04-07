import * as React from "react"
import { Badge, Text } from "../../shared/components/ui"
import Image from "next/image"
import { FOCUS_SKILL_AVATARS, FOCUS_SKILL_STACKED_IMAGES } from "./focusSkill.data"

export function FocusSkillSection() {
  return (
    <section className="relative w-full bg-black py-16 md:py-24 flex flex-col items-center justify-center">
      <div className="w-full max-w-[1280px] mx-auto px-5 md:px-6 relative">
        <div className="flex flex-col lg:flex-row w-full justify-between items-stretch gap-8 lg:gap-0 lg:h-[640px]">

          {/* Left Large Image */}
          <div className="w-full lg:w-[48%] relative rounded-[24px] md:rounded-[32px] overflow-hidden border border-white/5 shadow-sm" style={{ aspectRatio: "4/3" }}>
            <Image
              src="/assets/images/img6.jpg"
              fill
              className="object-cover"
              alt="Student focusing on laptop"
            />
          </div>

          {/* Right Content Area */}
          <div className="w-full lg:w-[48%] flex flex-row lg:flex-row justify-between py-4 lg:py-10">

            {/* Inner Left: Badge & Text block */}
            <div className="flex flex-col justify-between h-full flex-1">
              <Badge className="self-start" showDot={true} dotColor="#1F73FF">
                <span className="text-[13px] font-medium tracking-wide">No worries</span>
              </Badge>

              <div className="mt-6 lg:mt-auto mb-4 lg:mb-12 max-w-full lg:max-w-[280px]">
                <p className="text-[#999999] text-[14px] md:text-[15px] leading-[1.6] mb-5 md:mb-8">
                  The ability to concentrate<br />
                  deeply is the ultimate<br />
                  productivity hack
                </p>

                <Text
                  variant="h3"
                  as="h3"
                  className="text-white text-[24px] sm:text-[28px] md:text-[32px] leading-[1.3] font-medium tracking-tight"
                >
                  And fortunately it's<br />
                  a skill you can train<br />
                  &amp; develop.
                </Text>
              </div>
            </div>

            {/* Inner Right: Avatars & 3 Stacked Images */}
            <div className="flex flex-col justify-between items-end h-full ml-4 lg:ml-0">

              {/* Avatars */}
              <div className="flex flex-col items-end">
                <div className="flex -space-x-3 mb-2 md:mb-3">
                  {FOCUS_SKILL_AVATARS.map((src, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 md:w-9 md:h-9 rounded-full border-2 border-black overflow-hidden relative"
                      style={{ zIndex: i }}
                    >
                      <Image src={src} fill className="object-cover" alt={`Student ${i + 1}`} />
                    </div>
                  ))}
                </div>
                <p className="text-[#999999] text-[11px] md:text-[12px]">Join with 5K other students</p>
              </div>

              {/* Stacked Images */}
              <div className="flex flex-col gap-3 md:gap-4 mt-4 lg:mt-auto">
                {FOCUS_SKILL_STACKED_IMAGES.map((src, i) => (
                  <div
                    key={i}
                    className="relative w-[80px] h-[80px] md:w-[96px] md:h-[96px] lg:w-[104px] lg:h-[104px] rounded-[16px] md:rounded-[20px] overflow-hidden border border-white/5"
                  >
                    <Image src={src} fill className="object-cover" alt="Focus activity" />
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
