"use client"

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import Link from "next/link"

const slides = [
  {
    id: "rayban-meta",
    heading: "RAY-BAN X META",
    sub: "Smart eyewear drops",
    cta: { label: "Shop now", href: "/collections/rayban-x-meta" },
    image: "/hero-rayban-x-meta.jpg",
  },
  {
    id: "steals",
    heading: "STEALS OF THE MONTH",
    sub: "Limited-time offers",
    cta: { label: "Explore deals", href: "/collections/steals-of-the-month" },
    image: "/hero-steals-of-the-month.jpg",
  },
  {
    id: "brands",
    heading: "TOP BRANDS",
    sub: "Curated selection",
    cta: { label: "Shop brands", href: "/collections/brands" },
    image: "/hero-top-brands-eyewear.jpg",
  },
]

export function HomeHero() {
  return (
    <section className="border-b border-(--color-border) bg-(--color-card)">
      <div className="mx-auto max-w-6xl px-0 md:px-4 py-4 md:py-6">
        <Carousel className="relative">
          <CarouselContent className="rounded-xl border border-(--color-border) bg-(--color-card)">
            {slides.map((s) => (
              <CarouselItem key={s.id}>
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={s.image || "/placeholder.svg"}
                    alt={s.heading}
                    className="h-[360px] w-full object-cover md:h-[520px]"
                  />
                  <div className="absolute inset-0 flex items-end justify-start p-6 md:p-10">
                    <div className="inline-flex flex-col gap-2 rounded-lg bg-(--color-secondary)/90 p-4">
                      <h1 className="text-balance text-xl font-semibold tracking-tight md:text-3xl">{s.heading}</h1>
                      <p className="text-sm text-(--color-muted-foreground)">{s.sub}</p>
                      <div className="pt-1">
                        <Link
                          href={s.cta.href}
                          className="inline-flex items-center rounded-full bg-(--color-primary) px-4 py-2 text-sm font-medium text-(--color-primary-foreground)"
                        >
                          {s.cta.label}
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="!-left-3 md:!-left-6 bg-(--color-card)" />
          <CarouselNext className="!-right-3 md:!-right-6 bg-(--color-card)" />
        </Carousel>
      </div>
    </section>
  )
}
