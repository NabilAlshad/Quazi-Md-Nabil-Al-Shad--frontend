import Image from "next/image"

import {
  COURSE_CURRICULUM_CONTENT,
  COURSE_FEATURES,
} from "../data/courseCurriculum.data"
import type { CourseFeature } from "../types/courseCurriculum.types"
import { Button } from "../../../shared/components/ui"

export function CourseCurriculumFeatureCard() {
  return (
    <div className="relative w-full overflow-hidden rounded-2xl p-px shadow-[0_0_20px_rgba(31,115,255,0.15)] group">
      <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,#1F73FF_50%,transparent_100%)] opacity-80" />
      <div className="relative w-full h-full bg-[#141416]/90 border border-white/5 rounded-2xl p-8 flex flex-col backdrop-blur-sm z-10 transition-colors duration-300">
        <h3 className="text-white text-[22px] font-medium mb-8 tracking-tight">
          {COURSE_CURRICULUM_CONTENT.featureCardTitle}
        </h3>

        <ul className="flex flex-col gap-4 mb-10">
          {COURSE_FEATURES.map((feature: CourseFeature) => (
            <li key={feature.bold} className="flex items-center gap-3">
              <Image
                src="/assets/icons/lesson-icon.svg"
                width={80}
                height={80}
                alt="Lesson"
                className="shrink-0 block"
              />
              <p className="text-[14px] text-white/80 leading-relaxed">
                <span className="text-white font-medium">{feature.bold}</span>
                {feature.rest}
              </p>
            </li>
          ))}
        </ul>

        <Button className="w-full bg-[#2764ff] hover:bg-[#1F73FF] text-white rounded-xl h-12 text-[16px] font-medium transition-all duration-200 shadow-[0_0_20px_rgba(31,115,255,0.3)] hover:shadow-[0_0_25px_rgba(31,115,255,0.4)]">
          {COURSE_CURRICULUM_CONTENT.ctaText}
        </Button>
      </div>
    </div>
  )
}
