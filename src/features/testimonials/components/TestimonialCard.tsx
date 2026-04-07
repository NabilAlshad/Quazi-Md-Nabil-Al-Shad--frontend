"use client";

import * as React from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { TestimonialSlide } from "../types/testimonials.types";
import { CARD_W } from "../constants/testimonials.constants";

interface TestimonialCardProps {
  slide: TestimonialSlide;
}

export function TestimonialCard({ slide }: TestimonialCardProps) {
  return (
    <div
      style={{ width: `${CARD_W}px`, minWidth: `${CARD_W}px` }}
      className="h-95 shrink-0"
    >
      {slide.type === "text" ? (
        <div className="w-full h-full bg-[#0f0f11] border border-white/[0.06] rounded-2xl p-6 flex flex-col justify-between">
          <div className="flex flex-col gap-4">
            <div className="w-11 h-11 rounded-full overflow-hidden relative shrink-0">
              <Image
                src={slide.avatar}
                alt={slide.name}
                fill
                className="object-cover"
              />
            </div>
            <p className="text-[14px] text-[#9b9ba8] leading-[1.65]">
              {slide.text}
            </p>
          </div>
          <div className="mt-4">
            <h4 className="text-white text-[14px] font-semibold">
              {slide.name}
            </h4>
            <p className="text-[12px] text-[#6b6b78] mt-0.5">
              {slide.role}
            </p>
          </div>
        </div>
      ) : (
        <div className="w-full h-full relative rounded-2xl overflow-hidden group cursor-pointer">
          <Image
            src={slide.bgImage!}
            alt={slide.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/75" />
          <div className="absolute top-5 left-5">
            <div className="w-11 h-11 rounded-full overflow-hidden relative border border-white/20">
              <Image
                src={slide.avatar}
                alt={slide.name}
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-13 h-13 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <Play className="w-5 h-5 text-black ml-0.5 fill-black" />
            </div>
          </div>
          <div className="absolute bottom-5 left-5">
            <h4 className="text-white text-[14px] font-semibold leading-tight">
              {slide.name}
            </h4>
            <p className="text-[12px] text-white/60 mt-0.5">
              {slide.role}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
