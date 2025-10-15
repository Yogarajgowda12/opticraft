import Link from "next/link"

const categories = [
  { id: "rayban-x-meta", title: "RAYBAN X META", href: "/collections/rayban-x-meta" },
  { id: "steals", title: "STEALS OF THE MONTH", href: "/collections/steals-of-the-month" },
  { id: "men", title: "MEN", href: "/collections/men" },
  { id: "women", title: "WOMEN", href: "/collections/women" },
  { id: "brands", title: "SHOP BY BRAND", href: "/collections/brands" },
  { id: "kids", title: "KIDS", href: "/collections/kids" },
  { id: "lenses", title: "CONTACT LENSES", href: "/collections/contact-lenses" },
]

export function CategoryTiles() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((c) => (
        <Link
          key={c.id}
          href={c.href}
          className="group rounded-xl border border-(--color-border) bg-(--color-card) p-4 transition-colors hover:bg-(--color-secondary)"
        >
          <div className="aspect-[4/3] overflow-hidden rounded-lg border border-(--color-border) bg-(--color-muted)">
            <img
              src="/eyewear-collection-category-placeholder.jpg"
              alt={`${c.title} preview`}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-4 flex items-center justify-between">
            <h3 className="text-sm font-medium tracking-wide">{c.title}</h3>
            <span className="text-xs text-(--color-muted-foreground)">Explore →</span>
          </div>
        </Link>
      ))}
    </div>
  )
}
