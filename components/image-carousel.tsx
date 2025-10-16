"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

type CarouselImage = {
  id: string
  src: string
  alt: string
  title?: string
  description?: string
}

export function ImageCarousel({
  images,
  autoPlay = false,
  interval = 5000,
  showControls = true,
  showIndicators = true,
  className,
}: {
  images: CarouselImage[]
  autoPlay?: boolean
  interval?: number
  showControls?: boolean
  showIndicators?: boolean
  className?: string
}) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!autoPlay || images.length <= 1) return
    const id = setInterval(() => setIndex((i) => (i + 1) % images.length), interval)
    return () => clearInterval(id)
  }, [autoPlay, images.length, interval])

  const go = (dir: -1 | 1) => {
    setIndex((i) => {
      const next = i + dir
      if (next < 0) return images.length - 1
      if (next >= images.length) return 0
      return next
    })
  }

  const current = images[index]

  return (
    <div className={cn("relative w-full", className)}>
      <div className="absolute inset-0">
        <Image
          src={current?.src || "/placeholder.svg?height=600&width=1200&query=carousel"}
          alt={current?.alt || "Carousel"}
          fill
          priority
          className="object-cover"
        />
      </div>

      {showControls && images.length > 1 && (
        <div className="absolute inset-0 flex items-center justify-between px-4 z-10">
          <button
            aria-label="Previous"
            onClick={() => go(-1)}
            className="rounded-full bg-black/40 text-white px-3 py-1"
          >
            {"<"}
          </button>
          <button aria-label="Next" onClick={() => go(1)} className="rounded-full bg-black/40 text-white px-3 py-1">
            {">"}
          </button>
        </div>
      )}

      {showIndicators && images.length > 1 && (
        <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center gap-2 z-10">
          {images.map((img, i) => (
            <span
              key={img.id}
              aria-label={`Slide ${i + 1}`}
              className={cn("h-2 w-2 rounded-full", i === index ? "bg-white" : "bg-white/50")}
            />
          ))}
        </div>
      )}
    </div>
  )
}
