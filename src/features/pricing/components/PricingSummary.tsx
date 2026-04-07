import Image from "next/image"

import { Badge } from "../../../shared/components/ui"
import { PRICING_BONUSES, PRICING_CONTENT } from "../data/pricing.data"

export function PricingSummary() {
  return (
    <div className="flex flex-col gap-6">
      <Badge showDot dotColor="#1F73FF" className="self-start">
        <span className="text-[13px] font-medium">
          {PRICING_CONTENT.badgeText}
        </span>
      </Badge>

      <h2 className="text-white text-left text-[20px] sm:text-[26px] md:text-[32px] lg:text-[36px] font-semibold leading-[1.15] tracking-tight">
        {PRICING_CONTENT.headingText}
      </h2>

      <p className="text-[15px] text-white/50 leading-relaxed -mt-2">
        {PRICING_CONTENT.descriptionText}
      </p>

      <ul className="flex flex-col gap-2 mt-2">
        {PRICING_BONUSES.map((bonus) => (
          <li key={bonus.label} className="flex items-center gap-3">
            <Image
              src="/assets/icons/lesson-icon.svg"
              width={80}
              height={80}
              alt="plus"
              className="shrink-0 block"
            />
            <span className="text-[14px] text-white/70 leading-relaxed">
              <span className="text-white font-medium">{bonus.label}</span>{" "}
              {bonus.description}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
