import * as React from "react"

import { cn } from "@/lib/utils"

const inputBase =
  "flex h-9 w-full min-w-0 rounded-xl border border-border bg-bg-tertiary px-3 py-2 text-base text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground outline-none transition-[color,box-shadow,border-color] duration-200 ease-[ease] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground md:text-sm"
const inputFocus =
  "focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
const inputInvalid =
  "aria-invalid:border-state-error aria-invalid:ring-2 aria-invalid:ring-state-error/20 aria-invalid:ring-offset-2 aria-invalid:ring-offset-background"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(inputBase, inputFocus, inputInvalid, className)}
      {...props}
    />
  )
}

export { Input }
