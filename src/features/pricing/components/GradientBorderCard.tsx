import type { ReactNode } from "react"

import { BOX_SHADOW, GRADIENT_BORDER_BG } from "../constants/pricing.constants"

interface GradientBorderCardProps {
  children: ReactNode
  className?: string
  innerClassName?: string
  radius?: string
}

export function GradientBorderCard({
  children,
  className = "",
  innerClassName = "",
  radius = "16px",
}: GradientBorderCardProps) {
  return (
    <div
      className={className}
      style={{
        background: GRADIENT_BORDER_BG,
        boxShadow: BOX_SHADOW,
        padding: "1px",
        borderRadius: radius,
      }}
    >
      <div
        className={innerClassName}
        style={{ borderRadius: `calc(${radius} - 1px)` }}
      >
        {children}
      </div>
    </div>
  )
}
