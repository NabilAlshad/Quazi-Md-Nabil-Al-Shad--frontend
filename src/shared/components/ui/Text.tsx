import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../utils/cn"

const textVariants = cva("text-foreground", {
  variants: {
    variant: {
      h1: "scroll-m-20 text-5xl font-medium tracking-tight",
      h2: "scroll-m-20 text-4xl font-medium tracking-tight",
      h3: "scroll-m-20 text-3xl font-medium tracking-tight",
      h4: "scroll-m-20 text-2xl font-semibold tracking-tight",
      h5: "scroll-m-20 text-xl font-semibold tracking-tight",
      body: "text-base leading-7",
      sm: "text-sm leading-6",
      muted: "text-sm text-muted-foreground",
    },
  },
  defaultVariants: {
    variant: "body",
  },
})

export interface TextProps
  extends React.HTMLAttributes<HTMLParagraphElement>,
    VariantProps<typeof textVariants> {
  as?: React.ElementType
}

const Text = React.forwardRef<HTMLParagraphElement, TextProps>(
  ({ className, variant, as, ...props }, ref) => {
    const Comp = as || (
      variant === "h1" ? "h1" :
      variant === "h2" ? "h2" :
      variant === "h3" ? "h3" :
      variant === "h4" ? "h4" :
      variant === "h5" ? "h5" : "p"
    )

    return (
      <Comp
        ref={ref}
        className={cn(textVariants({ variant }), className)}
        {...props}
      />
    )
  }
)
Text.displayName = "Text"

export { Text, textVariants }
