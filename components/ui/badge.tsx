import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-xl border px-2.5 py-0.5 text-xs font-medium transition-colors duration-200 ease-[ease]",
  {
    variants: {
      variant: {
        success:
          "border-state-success/30 bg-state-success/10 text-state-success",
        warning:
          "border-state-warning/30 bg-state-warning/10 text-state-warning",
        error:
          "border-state-error/30 bg-state-error/10 text-state-error",
        neutral:
          "border-border bg-bg-tertiary text-text-secondary",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  }
)

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
