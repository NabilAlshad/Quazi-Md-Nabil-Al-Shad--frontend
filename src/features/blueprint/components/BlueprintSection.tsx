"use client";

import * as React from "react";
import { Badge, Text } from "../../../shared/components/ui";
import {
  Lightbulb,
  Brain,
  BadgeCheck,
  Waypoints,
  LucideProps,
} from "lucide-react";
import { BLUEPRINT_CONTENT, BLUEPRINT_STEPS } from "../data/blueprint.data";
import type { BlueprintIconName } from "../types/blueprint.types";


const ICON_MAP: Record<BlueprintIconName, React.FC<LucideProps>> = {
  Lightbulb,
  Brain,
  BadgeCheck,
  Waypoints,
};

export function BlueprintSection() {
  return (
    <section className="relative w-full overflow-hidden bg-black py-24 md:py-32 flex flex-col items-center justify-center">
      <div className="container relative z-10 mx-auto px-6 flex flex-col items-center">
        
        <Badge className="mb-8 relative z-10" showDot={true} dotColor="#1F73FF">
          <span className="text-[13px] font-medium tracking-wide">
            {BLUEPRINT_CONTENT.badgeText}
          </span>
        </Badge>

        
        <Text
          variant="h2"
          as="h2"
          className="max-w-xl text-left md:text-center mb-20 text-[22px] md:text-4xl lg:text-[42px] leading-tight font-normal tracking-tight text-white/95"
        >
          {BLUEPRINT_CONTENT.headingLines.map((line, index) => (
            <React.Fragment key={line}>
              {line}
              {index < BLUEPRINT_CONTENT.headingLines.length - 1 && <br />}
            </React.Fragment>
          ))}
        </Text>

        
        <div className="w-full max-w-85 sm:max-w-95 mx-auto text-left relative">
          
          <div className="absolute left-1 top-6 bottom-[15%] w-0.5 bg-gradient-to-b from-[#1F73FF]/40 via-[#1F73FF]/15 to-transparent" />

          <div className="flex flex-col gap-12 sm:gap-14">
            {BLUEPRINT_STEPS.map((step, idx) => {
              const Icon = ICON_MAP[step.icon];
              return (
                <div
                  key={idx}
                  className="relative pl-14 sm:pl-18 flex flex-col items-start"
                >
                  
                  <div className="absolute left-0 top-4.75 w-2.5 h-2.5 rounded-full bg-[#1F73FF] shadow-[0_0_12px_2px_rgba(31,115,255,0.8)]" />

                  
                  <div className="relative w-15 h-15 mb-5 overflow-hidden rounded-full p-px shadow-[0_0_20px_rgba(31,115,255,0.15)]">
                    <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,#1F73FF_50%,transparent_100%)] opacity-80" />
                    <div className="relative flex w-full h-full items-center justify-center rounded-full bg-[#141416] border border-white/5 backdrop-blur-3xl">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  
                  <p className="text-[#a1a1aa] font-normal leading-relaxed text-[15px] sm:text-[16px] whitespace-pre-line tracking-wide">
                    {step.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
