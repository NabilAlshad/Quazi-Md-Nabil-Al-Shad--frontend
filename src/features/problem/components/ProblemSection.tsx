"use client";

import * as React from "react";
import { Badge, Text } from "../../../shared/components/ui";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  PROBLEM_CONTENT,
  PROBLEM_TEXT_LINES,
  PROBLEM_IMAGES,
} from "../data/problem.data";

gsap.registerPlugin(ScrollTrigger);

export function ProblemSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const headingRef = React.useRef<HTMLHeadingElement>(null);
  const headingWords = PROBLEM_TEXT_LINES.join(" ").split(" ");

  useGSAP(
    () => {
      const el = headingRef.current;
      if (!el) return;

      const chars = el.querySelectorAll(".char");
      if (!chars.length) return;

      
      gsap.fromTo(
        chars,
        {
          color: "var(--text-dim)",
        },
        {
          color: "var(--heading-color)",
          duration: 0.2,
          stagger: 0.035, 
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none", 
          },
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="problem-section relative w-full overflow-hidden bg-black py-14 md:py-20 lg:py-24 flex flex-col items-center justify-center"
    >
      <div className="container relative z-10 mx-auto px-5 md:px-6 flex flex-col items-center text-center">
        
        <div className="absolute top-0 w-50 h-25 bg-primary/20 blur-[60px] rounded-full pointer-events-none" />

        
        <Badge
          className="mb-6 md:mb-8 relative z-10"
          showDot={true}
          dotColor="#1F73FF"
        >
          <span className="text-[11px] sm:text-[13px] font-medium tracking-wide">
            {PROBLEM_CONTENT.badgeText}
          </span>
        </Badge>

        
        <Text
          ref={headingRef}
          variant="h2"
          as="h2"
          className="max-w-[80%] text-justify md:text-center mb-10 md:mb-16 text-[20px] sm:text-[30px] md:text-[40px] lg:text-[48px] leading-[1.3] font-medium tracking-tight"
        >
          {headingWords.map((word, wordIdx) => (
            <React.Fragment key={`${word}-${wordIdx}`}>
              <span className="inline-block whitespace-nowrap">
                {word.split("").map((char, charIdx) => (
                  <span
                    key={`${wordIdx}-${charIdx}`}
                    className="char inline-block"
                  >
                    {char}
                  </span>
                ))}
              </span>
              {wordIdx < headingWords.length - 1 && (
                <span className="char inline-block whitespace-pre"> </span>
              )}
            </React.Fragment>
          ))}
        </Text>

        
        <div className="flex justify-center items-center gap-3 sm:gap-4 md:gap-6 w-full">
          {PROBLEM_IMAGES.map((img) => (
            <div
              key={img.src}
              className={`relative rounded-[16px] sm:rounded-[20px] overflow-hidden border border-white/5 ${img.z} ${img.shadow} flex-1 min-w-0`}
              style={{ aspectRatio: "1 / 1", maxWidth: "144px" }}
            >
              <Image
                src={img.src}
                fill
                className="object-cover"
                alt={img.alt}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
