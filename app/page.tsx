import type { Metadata } from "next"
import { HomeHero } from "@/components/home/hero"
import { CategoryTiles } from "@/components/home/category-tiles"
import { BrandStrip } from "@/components/home/brand-strip"
import { FeaturedProducts } from "@/components/home/featured-products"
import { Testimonials } from "@/components/home/testimonials"

export const metadata: Metadata = {
  title: "Opticraft — Premium Eyewear",
  description: "Opticraft: Discover eyewear for every face. Explore Ray-Ban x Meta, Men, Women, Kids, Lenses & more.",
}

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero slider */}
      <HomeHero />

      {/* Top promo strip */}
      <section className="border-b border-(--color-border) bg-(--color-card)">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-(--color-border) bg-(--color-secondary) p-3 text-center text-xs font-medium">
              Free Shipping on orders over ₹999
            </div>
            <div className="rounded-lg border border-(--color-border) bg-(--color-secondary) p-3 text-center text-xs font-medium">
              14-Day Easy Returns
            </div>
            <div className="rounded-lg border border-(--color-border) bg-(--color-secondary) p-3 text-center text-xs font-medium">
              100% Authentic Products
            </div>
          </div>
        </div>
      </section>

      {/* Category grid */}
      <section className="border-b border-(--color-border) bg-(--color-secondary)">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
          <h2 className="text-pretty text-2xl font-semibold tracking-tight md:text-3xl">Shop by Category</h2>
          <p className="mt-2 leading-6 text-(--color-muted-foreground)">Discover frames for every style.</p>
          <div className="mt-6">
            <CategoryTiles />
          </div>
        </div>
      </section>

      {/* Dual promos */}
      <section className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="overflow-hidden rounded-xl border border-(--color-border)">
            <img src="/hero-steals-of-the-month.jpg" alt="Steals" className="h-64 w-full object-cover md:h-80" />
          </div>
          <div className="overflow-hidden rounded-xl border border-(--color-border)">
            <img src="/hero-top-brands-eyewear.jpg" alt="Top Brands" className="h-64 w-full object-cover md:h-80" />
          </div>
        </div>
      </section>

      {/* Brand strip */}
      <section className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        <h2 className="text-pretty text-2xl font-semibold tracking-tight md:text-3xl">Shop by Brand</h2>
        <p className="mt-2 leading-6 text-(--color-muted-foreground)">Top brands curated for you.</p>
        <div className="mt-6">
          <BrandStrip />
        </div>
      </section>

      {/* Bestsellers */}
      <section className="border-y border-(--color-border) bg-(--color-card)">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-pretty text-2xl font-semibold tracking-tight md:text-3xl">Bestsellers</h2>
              <p className="mt-2 leading-6 text-(--color-muted-foreground)">Customer favorites this month.</p>
            </div>
          </div>
          <div className="mt-6">
            <FeaturedProducts />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        <Testimonials />
      </section>
    </div>
  )
}
