import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

/**
 * The rounded "pill" button used throughout the Cologne design.
 * It wraps the stock shadcn/ui `Button`, so it keeps focus rings,
 * `asChild` and accessibility, and only layers the brand styles on top.
 * On phones it fills the width of its container; from `sm` up it sizes to
 * its label. Pass `w-auto` to keep it compact on phones too.
 */
const pillButtonVariants = cva(
  "w-full rounded-full font-semibold sm:w-auto tracking-wide transition-[color,background-color,border-color,box-shadow,transform] [&_svg]:transition-transform hover:[&_svg:last-child]:translate-x-0.5",
  {
    variants: {
      tone: {
        /** Teal outline on light surfaces (the default in the design). */
        outline:
          "border border-brand bg-transparent text-foreground hover:border-brand-deep hover:bg-brand/10 hover:text-foreground",
        /** White pill for dark or photographic backgrounds. */
        light:
          "border border-white bg-white text-ink shadow-soft hover:bg-white/90 hover:text-ink",
        /** Translucent outline for dark or photographic backgrounds. */
        glass:
          "border border-white/40 bg-white/10 text-white backdrop-blur hover:bg-white/20 hover:text-white",
        /** Solid brand fill for the primary action on light surfaces. */
        solid:
          "border border-primary bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground",
      },
      size: {
        sm: "h-9 gap-1.5 px-4 text-xs",
        default: "h-11 gap-2 px-6 text-[13px]",
        lg: "h-12 gap-2 px-7 text-sm",
      },
    },
    defaultVariants: {
      tone: "outline",
      size: "default",
    },
  }
)

type PillButtonProps = Omit<
  React.ComponentProps<typeof Button>,
  "variant" | "size"
> &
  VariantProps<typeof pillButtonVariants>

function PillButton({ className, tone, size, ...props }: PillButtonProps) {
  return (
    <Button
      variant="ghost"
      data-tone={tone ?? "outline"}
      className={cn(pillButtonVariants({ tone, size }), className)}
      {...props}
    />
  )
}

export { PillButton, pillButtonVariants }
