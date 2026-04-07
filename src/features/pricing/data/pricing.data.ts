import type {
  PricingBonus,
  PricingContent,
  PricingFeature,
} from "../types/pricing.types"

export const PRICING_CONTENT: PricingContent = {
  badgeText: "Introducing",
  headingText: "The Deep Work Blueprint",
  descriptionText: "What extra you will get if you enroll now",
  discountTagText: "30% off",
  countdownLabel: "30% off until",
  ctaText: "Enroll now",
}

export const PRICING_FEATURES: PricingFeature[] = [
  { bold: "6h of videos", rest: " – Step-by-step deep work strategies." },
  { bold: "Templates & Trackers", rest: " – Stay on track effortlessly." },
  { bold: "Live Q&As", rest: " – Expert guidance & accountability." },
  { bold: "Exclusive Community", rest: " – Connect with others." },
]

export const PRICING_BONUSES: PricingBonus[] = [
  { label: "Bonus:", description: "1:1 coaching session to boost focus." },
  { label: "Discount:", description: "Save 30% when you enroll now!" },
]
