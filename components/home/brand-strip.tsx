"use client"

import { useRef } from "react"

const brands = [
  { id: "rayban", name: "Ray-Ban" },
  { id: "oakley", name: "Oakley" },
  { id: "tomford", name: "Tom Ford" },
  { id: "gucci", name: "Gucci" },
  { id: "prada", name: "Prada" },
  { id: "persol", name: "Persol" },
  { id: "boss", name: "HUGO BOSS" },
]

export function BrandStrip() {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <div ref={ref} className="no-scrollbar -mx-4 flex snap-x gap-6 overflow-x-auto px-4 py-2" aria-label="Brand logos">
      {brands.map((b) => (
        <div key={b.id} className="snap-start rounded-xl border border-(--color-border) bg-(--color-card) p-4">
          <img
            src="/placeholder-logo.png"
            alt={`${b.name} logo`}
            className="h-10 w-[120px] object-contain"
          />
        </div>
      ))}
    </div>
  )
}
