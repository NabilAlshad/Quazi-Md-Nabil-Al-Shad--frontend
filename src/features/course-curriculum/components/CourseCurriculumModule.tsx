import Image from "next/image"
import { Play } from "lucide-react"

import { COURSE_CURRICULUM_CONTENT } from "../data/courseCurriculum.data"
import type { CourseModule } from "../types/courseCurriculum.types"

const dividerStyle = {
  borderBottom: "1px solid",
  borderImageSource:
    "linear-gradient(90deg, rgba(36, 102, 242, 0) 0%, #2466F2 50%, rgba(36, 102, 242, 0) 100%)",
  borderImageSlice: 1,
} as const

interface CourseCurriculumModuleProps {
  expanded: boolean
  module: CourseModule
  onToggle: (id: number) => void
}

export function CourseCurriculumModule({
  expanded,
  module,
  onToggle,
}: CourseCurriculumModuleProps) {
  return (
    <div className="flex flex-col pb-8 md:pb-10" style={dividerStyle}>
      <button
        onClick={() => onToggle(module.id)}
        className="flex items-center justify-between w-full text-left focus:outline-none group cursor-pointer"
      >
        <div className="flex flex-col gap-1 pr-3">
          <span className="text-white font-medium text-[14px] sm:text-[16px] md:text-[17px] tracking-wide group-hover:text-white/80 transition-colors leading-snug">
            {module.title}
          </span>
          <span className="text-[#a1a1aa] text-[12px] sm:text-[13px]">
            {module.duration}
          </span>
        </div>
        <div className="flex items-center justify-center w-5 h-5">
          <Image
            src={
              expanded
                ? "/assets/icons/arrow-up.svg"
                : "/assets/icons/arrow-down.svg"
            }
            width={19}
            height={11}
            alt={expanded ? "Collapse" : "Expand"}
            className="transition-all duration-300 opacity-80 curriculum-arrow"
          />
        </div>
      </button>

      {expanded && module.items.length > 0 && (
        <div className="mt-8 flex flex-col pl-2">
          {module.items.map((item, index) => (
            <div
              key={item.title}
              className="flex items-center justify-between w-full pb-4 mb-4 last:mb-0 last:pb-0 gap-2"
              style={index !== module.items.length - 1 ? dividerStyle : undefined}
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
                <span
                  className={`min-w-0 truncate text-[13px] sm:text-[15px] ${
                    item.active ? "text-white/90" : "text-white/50"
                  }`}
                >
                  {item.title}
                </span>
              </div>

              <div className="flex items-center gap-2 sm:gap-4 shrink-0">
                {item.preview && (
                  <span className="hidden sm:inline-flex px-3 py-1 text-[12px] font-medium bg-[#1a2b4b] text-[#558eff] rounded-full border border-[#1F73FF]/20">
                    {COURSE_CURRICULUM_CONTENT.previewLabel}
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
  )
}
