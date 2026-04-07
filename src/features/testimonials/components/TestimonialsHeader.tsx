"use client";

import * as React from "react";
import { Badge, Text } from "../../../shared/components/ui";

interface TestimonialsHeaderProps {
  badgeText: string;
  headingLines: string[];
}

export function TestimonialsHeader({ badgeText, headingLines }: TestimonialsHeaderProps) {
  return (
    <div className="flex flex-col items-center mb-24">
      <Badge className="mb-6" showDot dotColor="#1F73FF">
        <span className="text-[13px] font-medium tracking-wide">
          {badgeText}
        </span>
      </Badge>
      <Text
        variant="h2"
        as="h2"
        className="w-full md:text-center text-[26px] sm:text-4xl md:text-5xl leading-[1.1] font-normal tracking-tight text-white/95"
      >
        {headingLines.map((line, index) => (
          <React.Fragment key={line}>
            {line}
            {index < headingLines.length - 1 && <br />}
          </React.Fragment>
        ))}
      </Text>
    </div>
  );
}
