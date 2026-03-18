import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "cx" | "ie" | "outline"
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variants = {
    default: "bg-white/10 text-white border-white/20",
    cx: "bg-primary/20 text-primary-foreground border-primary/30 shadow-[0_0_10px_rgba(56,189,248,0.2)]",
    ie: "bg-accent/20 text-accent-foreground border-accent/30 shadow-[0_0_10px_rgba(168,85,247,0.2)]",
    outline: "border border-white/20 text-white/70"
  }
  
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors backdrop-blur-sm",
        variants[variant],
        className
      )}
      {...props}
    />
  )
}
