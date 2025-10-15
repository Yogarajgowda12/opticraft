import Link from "next/link"

const brands = [
  { id: "rayban", name: "Ray-Ban" },
  { id: "oakley", name: "Oakley" },
  { id: "tomford", name: "Tom Ford" },
  { id: "gucci", name: "Gucci" },
  { id: "prada", name: "Prada" },
  { id: "persol", name: "Persol" },
  { id: "boss", name: "HUGO BOSS" },
]

export default function BrandsLandingPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-2xl font-semibold">Shop by Brand</h1>
      <p className="mt-2 text-(--color-muted-foreground)">Explore our selection from top eyewear brands.</p>

      <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
        {brands.map((b) => (
          <Link
            key={b.id}
            href={`/collections/brands`}
            className="group flex flex-col items-center justify-center gap-3 rounded-xl border border-(--color-border) bg-(--color-card) p-6"
          >
            <img src="/placeholder-logo.png" alt={`${b.name} logo`} className="h-10 w-[120px] object-contain" />
            <span className="text-sm font-medium">{b.name}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}


