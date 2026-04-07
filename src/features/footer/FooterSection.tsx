"use client"

import * as React from "react"
import Image from "next/image"
import { FOOTER_NAV_LINKS, FOOTER_AVATARS } from "./footer.data"

/* ── Avatar stack ─────────────────────────────────────────────── */
function AvatarStack() {
  return (
    <div className="flex items-center">
      {FOOTER_AVATARS.map((src, i) => (
        <div
          key={i}
          className="relative w-9 h-9 rounded-full border-2 border-[#2466F2] overflow-hidden"
          style={{ marginLeft: i === 0 ? 0 : -10, zIndex: FOOTER_AVATARS.length - i }}
        >
          <Image src={src} alt={`student ${i + 1}`} fill className="object-cover" />
        </div>
      ))}
    </div>
  )
}

/* ── Arrow button ──────────────────────────────────────────────── */
function ArrowButton() {
  return (
    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 cursor-pointer hover:scale-105 transition-transform duration-200">
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
        <path d="M4 9h10M9.5 4.5L14 9l-4.5 4.5" stroke="#111" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

/* ── Student CTA card ─────────────────────────────────────────── */
function StudentCard() {
  return (
    <div
      className="flex items-center justify-between gap-4 rounded-2xl px-5 py-4 min-w-[270px] max-w-[320px] w-full"
      style={{ background: "#2466F2" }}
    >
      <div className="flex flex-col gap-2">
        <AvatarStack />
        <p className="footer-join-text text-white text-[14px] font-medium leading-snug">
          Join with 5K other students
        </p>
      </div>
      <ArrowButton />
    </div>
  )
}

/* ── Gradient divider ─────────────────────────────────────────── */
function GradientDivider() {
  return (
    <div
      className="w-full h-px"
      style={{
        background:
          "linear-gradient(90deg, rgba(36,102,242,0) 0%, #2466F2 50%, rgba(36,102,242,0) 100%)",
      }}
    />
  )
}

/* ── Main footer ──────────────────────────────────────────────── */
export function FooterSection() {
  return (
    <footer className="w-full bg-black font-sans">
      <div className="container mx-auto px-6 max-w-[1280px] pt-16 pb-8 flex flex-col gap-10">

        {/* ── Top row ──────────────────────────────────────── */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Brand / course title */}
          <div className="flex flex-col gap-2">
            <h2 className="text-white text-[28px] md:text-[32px] font-semibold leading-tight tracking-tight">
              The Deep<br />Work Blueprint
            </h2>
            <p className="text-white/50 text-[14px]">
              Master Focus &amp; Get More Done in Less Time
            </p>
          </div>

          {/* Student CTA card */}
          <StudentCard />
        </div>

        {/* ── Divider ──────────────────────────────────────── */}
        <GradientDivider />

        {/* ── Bottom bar ───────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-[13px]">
            © Copyright 2024, All Rights Reserved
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
