export const NAV_LINKS = [
  { label: "Overview",      href: "#overview" },
  { label: "Curriculum",    href: "#curriculum" },
  { label: "Testimonials",  href: "#testimonials" },
  { label: "Pricing",       href: "#pricing" },
] as const

export type NavLink = (typeof NAV_LINKS)[number]
