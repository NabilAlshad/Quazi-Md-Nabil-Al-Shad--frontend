export type SlideType = "text" | "video"

export interface TestimonialSlide {
  id: number
  type: SlideType
  name: string
  role: string
  avatar: string
  text?: string
  bgImage?: string
}

export interface TestimonialsContent {
  badgeText: string
  headingLines: string[]
  joinText: string
  previousAriaLabel: string
  nextAriaLabel: string
}
