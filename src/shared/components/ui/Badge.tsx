import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../utils/cn"

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "bg-[#161618] text-white/80 border border-white/5",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-red-500 text-white hover:bg-red-500/80",
        outline: "text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
    showDot?: boolean;
    dotColor?: string;
}

function Badge({ className, variant, showDot, dotColor, children, ...props }: BadgeProps) {
  return (
    <div className={cn("relative inline-flex overflow-hidden rounded-full p-[1px] shadow-[0_4px_24px_rgba(31,115,255,0.15)] group/badge", className)} {...props}>
      <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,#1F73FF_50%,transparent_100%)] opacity-80" />
      <div className={cn("relative flex h-full w-full items-center justify-center rounded-full backdrop-blur-3xl", badgeVariants({ variant }))}>
        {showDot && (
          <span 
            className="mr-2 h-2 w-2 rounded-full" 
            style={{ backgroundColor: dotColor || '#1F73FF', boxShadow: `0 0 8px ${dotColor || '#1F73FF'}` }} 
          />
        )}
        {children}
      </div>
    </div>
  )
}

export { Badge, badgeVariants }
