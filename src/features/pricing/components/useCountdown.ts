import * as React from "react"

import type { CountdownParts } from "../types/pricing.types"

export function useCountdown(targetMs: number): CountdownParts {
  const deadline = React.useRef<number | null>(null)
  const [remaining, setRemaining] = React.useState(targetMs)

  React.useEffect(() => {
    deadline.current = Date.now() + targetMs

    const tick = () => {
      if (deadline.current === null) return
      setRemaining(Math.max(0, deadline.current - Date.now()))
    }

    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [targetMs])

  const total = Math.floor(remaining / 1000)

  return {
    d: Math.floor(total / 86400),
    h: Math.floor(total / 3600) % 24,
    m: Math.floor(total / 60) % 60,
    s: total % 60,
  }
}
