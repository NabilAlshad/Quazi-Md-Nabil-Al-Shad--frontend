export interface PricingFeature {
  bold: string
  rest: string
}

export const PRICING_FEATURES: PricingFeature[] = [
  { bold: "6h of videos", rest: " – Step-by-step deep work strategies." },
  { bold: "Templates & Trackers", rest: " – Stay on track effortlessly." },
  { bold: "Live Q&As", rest: " – Expert guidance & accountability." },
  { bold: "Exclusive Community", rest: " – Connect with others." },
]

export interface PricingBonus {
  label: string
  description: string
}

export const PRICING_BONUSES: PricingBonus[] = [
  { label: "Bonus:", description: "1:1 coaching session to boost focus." },
  { label: "Discount:", description: "Save 30% when you enroll now!" },
]
