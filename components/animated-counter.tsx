"use client"

import { useEffect, useState } from "react"

export function AnimatedCounter({ end, className }: { end: number; className?: string }) {
  // Minimal no-frills: count up quickly
  const [val, setVal] = useState(0)
  useEffect(() => {
    let frame = 0
    const steps = 20
    const inc = Math.max(1, Math.round(end / steps))
    const id = setInterval(() => {
      frame += 1
      setVal((v) => {
        const next = v + inc
        if (next >= end || frame >= steps) {
          clearInterval(id)
          return end
        }
        return next
      })
    }, 16)
    return () => clearInterval(id)
  }, [end])
  return <span className={className}>{val.toLocaleString("id-ID")}</span>
}
