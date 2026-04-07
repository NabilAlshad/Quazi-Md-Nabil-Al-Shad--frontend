interface PricingTimeUnitProps {
  label: string
  value: number
}

export function PricingTimeUnit({ label, value }: PricingTimeUnitProps) {
  return (
    <span className="inline-flex items-baseline gap-0.75">
      <span className="text-white font-semibold tabular-nums">
        {String(value).padStart(2, "0")}
      </span>
      <span className="text-white/50 text-[13px]">{label}</span>
    </span>
  )
}
