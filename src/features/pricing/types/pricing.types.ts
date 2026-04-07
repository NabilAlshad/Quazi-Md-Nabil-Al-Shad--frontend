export interface PricingFeature {
  bold: string
  rest: string
}

export interface PricingBonus {
  label: string
  description: string
}

export interface PricingContent {
  badgeText: string
  headingText: string
  descriptionText: string
  discountTagText: string
  countdownLabel: string
  ctaText: string
}

export interface CountdownParts {
  d: number
  h: number
  m: number
  s: number
}
