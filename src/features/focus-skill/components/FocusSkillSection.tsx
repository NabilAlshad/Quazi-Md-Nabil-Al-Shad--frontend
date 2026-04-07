import * as React from "react"
import { Badge, Text } from "../../../shared/components/ui"
import Image from "next/image"
import { FOCUS_SKILL_CONTENT, FOCUS_SKILL_AVATARS, FOCUS_SKILL_STACKED_IMAGES } from "../data/focusSkill.data"

export function FocusSkillSection() {
  return (
    <section className="relative w-full bg-black py-16 md:py-24 flex flex-col items-center justify-center">
      <div className="w-full max-w-320 mx-auto px-5 md:px-6 relative">
        <div className="flex flex-col lg:flex-row w-full justify-between items-stretch gap-8 lg:gap-0 lg:h-160">

          
          <div className="w-full lg:w-[48%] relative rounded-[24px] md:rounded-[32px] overflow-hidden border border-white/5 shadow-sm" style={{ aspectRatio: "4/3" }}>
            <Image
              src="/assets/images/img6.jpg"
              fill
              className="object-cover"
              alt="Student focusing on laptop"
            />
          </div>

          
          <div className="w-full lg:w-[48%] flex flex-row lg:flex-row justify-between py-4 lg:py-10">

            
            <div className="flex flex-col justify-between h-full flex-1">
              <Badge className="self-start" showDot={true} dotColor="#1F73FF">
                <span className="text-[13px] font-medium tracking-wide">{FOCUS_SKILL_CONTENT.badgeText}</span>
              </Badge>

              <div className="mt-6 lg:mt-auto mb-4 lg:mb-12 max-w-full lg:max-w-70">
                <p className="text-[#999999] text-[14px] md:text-[15px] leading-[1.6] mb-5 md:mb-8">
                  {FOCUS_SKILL_CONTENT.descriptionLines.map((line, index) => (
                    <React.Fragment key={line}>
                      {line}
                      {index < FOCUS_SKILL_CONTENT.descriptionLines.length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </p>

                <Text
                  variant="h3"
                  as="h3"
                  className="text-white text-justify sm:text-left text-[22px] sm:text-[28px] md:text-[32px] leading-[1.3] font-medium tracking-tight"
                >
                  {FOCUS_SKILL_CONTENT.headingLines.map((line, index) => (
                    <React.Fragment key={line}>
                      {line}
                      {index < FOCUS_SKILL_CONTENT.headingLines.length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </Text>
              </div>
            </div>

            
            <div className="flex flex-col justify-between items-end h-full ml-4 lg:ml-0">

              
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
                <p className="text-[#999999] text-[11px] md:text-[12px]">{FOCUS_SKILL_CONTENT.joinText}</p>
              </div>

              
              <div className="flex flex-col gap-3 md:gap-4 mt-4 lg:mt-auto">
                {FOCUS_SKILL_STACKED_IMAGES.map((src, i) => (
                  <div
                    key={i}
                    className="relative w-20 h-20 md:w-24 md:h-24 lg:w-26 lg:h-26 rounded-[16px] md:rounded-[20px] overflow-hidden border border-white/5"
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
