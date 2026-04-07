"use client"

import * as React from "react"
import { Badge, Text, Button } from "../../shared/components/ui"
import Image from "next/image"
import { Play } from "lucide-react"
import { COURSE_MODULES, COURSE_FEATURES, CourseFeature } from "./courseCurriculum.data"

export function CourseCurriculumSection() {
  const [expandedModule, setExpandedModule] = React.useState<number | null>(1)

  const toggleModule = (id: number) => {
    setExpandedModule(expandedModule === id ? null : id)
  }

  return (
    <section id="curriculum" className="w-full bg-black py-16 md:py-24 lg:py-32 flex flex-col items-center justify-center font-sans">
      <div className="container mx-auto px-5 md:px-6 max-w-5xl flex flex-col items-center">

        {/* Badge */}
        <Badge
          className="mb-8"
          showDot={true}
          dotColor="#1F73FF"
        >
          <span className="text-[13px] font-medium tracking-wide">
            Course Curriculum
          </span>
        </Badge>

        {/* Heading */}
        <Text
          variant="h2"
          as="h2"
          className="max-w-3xl text-center mb-10 md:mb-16 text-[26px] sm:text-3xl md:text-4xl lg:text-[42px] leading-[1.25] font-normal tracking-tight text-white/95"
        >
          Mastering Deep Work: A Structured<br className="hidden sm:block" />Path to Peak Productivity
        </Text>

        {/* Content Layout */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_480px] gap-8 md:gap-12 mt-4">

          {/* Left Column: Accordion */}
          <div className="flex flex-col gap-8 md:gap-10">
            {COURSE_MODULES.map((mod) => (
              <div
                key={mod.id}
                className="flex flex-col pb-8 md:pb-10"
                style={{
                  borderBottom: "1px solid",
                  borderImageSource: "linear-gradient(90deg, rgba(36, 102, 242, 0) 0%, #2466F2 50%, rgba(36, 102, 242, 0) 100%)",
                  borderImageSlice: 1,
                }}
              >
                <button
                  onClick={() => toggleModule(mod.id)}
                  className="flex items-center justify-between w-full text-left focus:outline-none group cursor-pointer"
                >
                  <div className="flex flex-col gap-1 pr-3">
                    <span className="text-white font-medium text-[14px] sm:text-[16px] md:text-[17px] tracking-wide group-hover:text-white/80 transition-colors leading-snug">
                      {mod.title}
                    </span>
                    <span className="text-[#a1a1aa] text-[12px] sm:text-[13px]">
                      {mod.duration}
                    </span>
                  </div>
                  <div className="flex items-center justify-center w-5 h-5">
                    <Image
                      src={expandedModule === mod.id ? "/assets/icons/arrow-up.svg" : "/assets/icons/arrow-down.svg"}
                      width={19}
                      height={11}
                      alt={expandedModule === mod.id ? "Collapse" : "Expand"}
                      className="transition-all duration-300 opacity-80 curriculum-arrow"
                    />
                  </div>
                </button>

                {/* Expanded Content */}
                {expandedModule === mod.id && mod.items.length > 0 && (
                  <div className="mt-8 flex flex-col pl-2">
                    {mod.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between w-full pb-4 mb-4 last:mb-0 last:pb-0 gap-2"
                        style={idx !== mod.items.length - 1 ? {
                          borderBottom: "1px solid",
                          borderImageSource: "linear-gradient(90deg, rgba(36, 102, 242, 0) 0%, #2466F2 50%, rgba(36, 102, 242, 0) 100%)",
                          borderImageSlice: 1,
                        } : {}}
                      >
                        <div className="flex items-center gap-2 sm:gap-4 min-w-0">
                          {item.active ? (
                            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0">
                              <Play className="w-3 h-3 sm:w-4 sm:h-4 text-[#1F73FF] ml-0.5 fill-[#1F73FF]" />
                            </div>
                          ) : (
                            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                              <Play className="w-3 h-3 sm:w-4 sm:h-4 text-white/40 ml-0.5 fill-white/40" />
                            </div>
                          )}
                          <span className={`min-w-0 truncate text-[13px] sm:text-[15px] ${item.active ? "text-white/90" : "text-white/50"}`}>
                            {item.title}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
                          {item.preview && (
                            <span className="hidden sm:inline-flex px-3 py-1 text-[12px] font-medium bg-[#1a2b4b] text-[#558eff] rounded-full border border-[#1F73FF]/20">
                              Preview
                            </span>
                          )}
                          <span className="text-white/40 text-[12px] sm:text-[14px]">
                            {item.duration}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Column: Card */}
          <div className="w-full">
            <div className="relative w-full overflow-hidden rounded-2xl p-[1px] shadow-[0_0_20px_rgba(31,115,255,0.15)] group">
              <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,#1F73FF_50%,transparent_100%)] opacity-80" />
              <div className="relative w-full h-full bg-[#141416]/90 border border-white/5 rounded-2xl p-8 flex flex-col backdrop-blur-sm z-10 transition-colors duration-300">
                <h3 className="text-white text-[22px] font-medium mb-8 tracking-tight">
                  Not only video lessons!
                </h3>

                <ul className="flex flex-col gap-4 mb-10">
                  {COURSE_FEATURES.map((feature: CourseFeature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <Image src="/assets/icons/lesson-icon.svg" width={80} height={80} alt="Lesson" className="shrink-0 block" />
                      <p className="text-[14px] text-white/80 leading-relaxed">
                        <span className="text-white font-medium">{feature.bold}</span>
                        {feature.rest}
                      </p>
                    </li>
                  ))}
                </ul>

                <Button className="w-full bg-[#2764ff] hover:bg-[#1F73FF] text-white rounded-xl h-12 text-[16px] font-medium transition-all duration-200 shadow-[0_0_20px_rgba(31,115,255,0.3)] hover:shadow-[0_0_25px_rgba(31,115,255,0.4)]">
                  Enroll now
                </Button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
