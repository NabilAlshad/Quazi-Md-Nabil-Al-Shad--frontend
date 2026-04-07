"use client"

import { FOOTER_CONTENT, FOOTER_NAV_LINKS } from "../data/footer.data"
import { GradientDivider } from "./GradientDivider"
import { StudentCard } from "./StudentCard"


export function FooterSection() {
  return (
    <footer className="w-full bg-black font-sans">
      <div className="container mx-auto px-6 max-w-320 pt-16 pb-8 flex flex-col gap-10">

        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          
          <div className="flex flex-col gap-2">
            <h2 className="text-white text-justify sm:text-left text-[24px] md:text-[32px] font-semibold leading-tight tracking-tight">
              {FOOTER_CONTENT.titleLines.map((line, index) => (
                <span key={line}>
                  {line}
                  {index < FOOTER_CONTENT.titleLines.length - 1 && <br />}
                </span>
              ))}
            </h2>
            <p className="text-white/50 text-[14px]">
              {FOOTER_CONTENT.description}
            </p>
          </div>

          
          <StudentCard />
        </div>

        
        <GradientDivider />

        
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-[13px]">
            {FOOTER_CONTENT.copyrightText}
          </p>
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2" aria-label="Footer navigation">
            {FOOTER_NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-white/60 text-[13px] hover:text-white transition-colors duration-200"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>

      </div>
    </footer>
  )
}
