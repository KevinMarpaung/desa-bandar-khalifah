"use client"

import type { ReactNode, CSSProperties } from "react"
import { cn } from "@/lib/utils"

export function AnimatedSection({
  children,
  className,
  animation,
  delay,
}: {
  children: ReactNode
  className?: string
  animation?: "fade-up" | "slide-left" | "slide-right" | "zoom-in"
  delay?: number
}) {
  const style: CSSProperties = delay ? { animationDelay: `${delay}ms` } : {}
  // This is a placeholder; styling/animation can be enhanced later
  return (
    <section className={cn(className)} style={style}>
      {children}
    </section>
  )
}
