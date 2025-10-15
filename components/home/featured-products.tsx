"use client"

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Card } from "@/components/ui/card"
import Link from "next/link"

type Product = { id: string; title: string; price: string; href: string; image: string }

const products: Product[] = [
  {
    id: "p1",
    title: "Opticraft Classic 01",
    price: "₹4,990",
    href: "/products/opticraft-classic-01",
    image: "/eyewear-classic-01.jpg",
  },
  {
    id: "p2",
    title: "Opticraft Classic 02",
    price: "₹5,490",
    href: "/products/opticraft-classic-02",
    image: "/eyewear-classic-02.jpg",
  },
  {
    id: "p3",
    title: "Opticraft Sport 01",
    price: "₹6,990",
    href: "/products/opticraft-sport-01",
    image: "/eyewear-sport-01.jpg",
  },
  {
    id: "p4",
    title: "Opticraft Retro 01",
    price: "₹5,990",
    href: "/products/opticraft-retro-01",
    image: "/eyewear-retro-01.jpg",
  },
  {
    id: "p5",
    title: "Opticraft BlueGuard",
    price: "₹3,990",
    href: "/products/opticraft-blueguard",
    image: "/eyewear-blue-light.jpg",
  },
]

export function FeaturedProducts() {
  return (
    <Carousel className="relative">
      <CarouselContent className="rounded-xl">
        {products.map((p) => (
          <CarouselItem key={p.id} className="sm:basis-1/2 lg:basis-1/3">
            <Card className="group h-full overflow-hidden rounded-xl border border-(--color-border) bg-(--color-card)">
              <Link href={p.href} className="block">
                <div className="flex flex-col p-4">
                  <div className="flex items-center justify-center rounded-lg border border-(--color-border) bg-(--color-muted)">
                    <img
                      src={p.image || "/placeholder.svg"}
                      alt={p.title}
                      className="h-[240px] w-full object-contain"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <h3 className="text-sm font-medium">{p.title}</h3>
                    <span className="text-sm text-(--color-foreground)">{p.price}</span>
                  </div>
                  <span className="mt-1 text-xs text-(--color-muted-foreground)">View details →</span>
                </div>
              </Link>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="!-left-3 bg-(--color-card)" />
      <CarouselNext className="!-right-3 bg-(--color-card)" />
    </Carousel>
  )
}
