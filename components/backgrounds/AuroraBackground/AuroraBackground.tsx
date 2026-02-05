"use client"

import { cn } from "@/lib/utils"

/**
 * Aurora-inspired animated gradient background.
 * CSS-based alternative inspired by React Bits Aurora.
 * @see https://reactbits.dev/backgrounds/aurora
 */
export function AuroraBackground({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative h-full w-full overflow-hidden",
        "bg-gradient-to-br from-slate-950 via-violet-950/50 to-slate-950",
        className
      )}
    >
      {/* Aurora layers - animated gradient blobs */}
      <div
        className="aurora-blob-1 absolute -top-1/2 -left-1/2 h-full w-full rounded-full bg-gradient-to-br from-violet-500/30 via-fuchsia-500/20 to-transparent blur-3xl"
        aria-hidden
      />
      <div
        className="aurora-blob-2 absolute -bottom-1/2 -right-1/2 h-full w-full rounded-full bg-gradient-to-tl from-cyan-500/25 via-blue-500/20 to-transparent blur-3xl"
        aria-hidden
      />
      <div
        className="aurora-blob-3 absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-rose-500/20 via-pink-500/15 to-transparent blur-3xl"
        aria-hidden
      />
      {/* Overlay for better contrast */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(15,23,42,0.4)_100%)]"
        aria-hidden
      />
    </div>
  )
}
