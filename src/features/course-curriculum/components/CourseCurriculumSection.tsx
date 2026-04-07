"use client";

import * as React from "react";
import { Badge, Text } from "../../../shared/components/ui";

import {
  COURSE_CURRICULUM_CONTENT,
  COURSE_MODULES,
} from "../data/courseCurriculum.data";
import { CourseCurriculumFeatureCard } from "./CourseCurriculumFeatureCard";
import { CourseCurriculumModule } from "./CourseCurriculumModule";

export function CourseCurriculumSection() {
  const [expandedModule, setExpandedModule] = React.useState<number | null>(1);

  const toggleModule = (id: number) => {
    setExpandedModule(expandedModule === id ? null : id);
  };

  return (
    <section
      id="curriculum"
      className="w-full bg-black py-16 md:py-24 lg:py-32 flex flex-col items-center justify-center font-sans"
    >
      <div className="container mx-auto px-5 md:px-6 max-w-5xl flex flex-col items-center">
        
        <Badge className="mb-8" showDot={true} dotColor="#1F73FF">
          <span className="text-[13px] font-medium tracking-wide">
            {COURSE_CURRICULUM_CONTENT.badgeText}
          </span>
        </Badge>

        
        <Text
          variant="h2"
          as="h2"
          className="max-w-3xl  md:text-center mb-10 md:mb-16 text-[22px] md:text-4xl lg:text-[42px] leading-[1.25] font-normal tracking-tight text-white/95"
        >
          {COURSE_CURRICULUM_CONTENT.headingLines[0]}
          <br className="hidden sm:block" />
          {COURSE_CURRICULUM_CONTENT.headingLines[1]}
        </Text>

        
        <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_480px] gap-8 md:gap-12 mt-4">
          
          <div className="flex flex-col gap-8 md:gap-10">
            {COURSE_MODULES.map((mod) => (
              <CourseCurriculumModule
                key={mod.id}
                expanded={expandedModule === mod.id}
                module={mod}
                onToggle={toggleModule}
              />
            ))}
          </div>

          
          <div className="w-full">
            <CourseCurriculumFeatureCard />
          </div>
        </div>
      </div>
    </section>
  );
}
