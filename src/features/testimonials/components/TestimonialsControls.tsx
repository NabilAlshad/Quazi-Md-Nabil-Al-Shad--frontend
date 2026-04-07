"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface TestimonialsControlsProps {
  joinText: string;
  onPrev: () => void;
  onNext: () => void;
  previousAriaLabel?: string;
  nextAriaLabel?: string;
}

export function TestimonialsControls({
  joinText,
  onPrev,
  onNext,
  previousAriaLabel,
  nextAriaLabel,
}: TestimonialsControlsProps) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
      <h3 className="text-white text-[20px] md:text-[22px] font-medium">
        {joinText}
      </h3>
      <div className="flex items-center gap-3">
        <button
          onClick={onPrev}
          className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 active:scale-95 transition-all group"
          aria-label={previousAriaLabel}
        >
          <ChevronLeft className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" />
        </button>
        <button
          onClick={onNext}
          className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 active:scale-95 transition-all group"
          aria-label={nextAriaLabel}
        >
          <ChevronRight className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" />
        </button>
      </div>
    </div>
  );
}
