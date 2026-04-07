"use client"

import * as React from "react"
import { cn } from "../../utils/cn"

type SectionRevealVariant = "ease-in" | "ease-out" | "fade-out"

interface SectionRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: SectionRevealVariant
  immediate?: boolean
  children: React.ReactNode
}

export function SectionReveal({
  variant = "ease-out",
  immediate = false,
  className,
  children,
  ...props
}: SectionRevealProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [visible, setVisible] = React.useState(immediate)

  React.useEffect(() => {
    if (immediate) return

    if (typeof window !== "undefined" && !("IntersectionObserver" in window)) {
      setVisible(true)
      return
    }

    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.18,
        rootMargin: "0px 0px -10% 0px",
      }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [immediate])

  return (
    <div
      ref={ref}
      className={cn(
        "section-reveal",
        `section-reveal-${variant}`,
        visible && "is-visible",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
