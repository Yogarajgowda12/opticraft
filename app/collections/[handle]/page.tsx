import { getCollectionByHandle } from "@/lib/shopify"
import Link from "next/link"

type Props = { params: { handle: string } }

export default async function CollectionPage({ params }: Props) {
  const collection = await getCollectionByHandle(params.handle)
  if (!collection) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-2xl font-semibold">Collection not found</h1>
        <p className="mt-2 text-(--color-muted-foreground)">We couldn't find this collection.</p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-2xl font-semibold">{collection.title}</h1>

      {/* Static filter sidebar + grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4">
        <aside className="md:col-span-1">
          <div className="rounded-lg border border-(--color-border) bg-(--color-card) p-4">
            <h2 className="text-sm font-semibold tracking-wide">Filters</h2>
            <div className="mt-4 space-y-4 text-sm">
              <div>
                <div className="font-medium">Gender</div>
                <div className="mt-2 space-y-2">
                  <label className="flex items-center gap-2"><input type="checkbox" /> Men</label>
                  <label className="flex items-center gap-2"><input type="checkbox" /> Women</label>
                  <label className="flex items-center gap-2"><input type="checkbox" /> Kids</label>
                </div>
              </div>
              <div>
                <div className="font-medium">Shape</div>
                <div className="mt-2 space-y-2">
                  <label className="flex items-center gap-2"><input type="checkbox" /> Rectangle</label>
                  <label className="flex items-center gap-2"><input type="checkbox" /> Round</label>
                  <label className="flex items-center gap-2"><input type="checkbox" /> Wayfarer</label>
                </div>
              </div>
              <div>
                <div className="font-medium">Price</div>
                <div className="mt-2 space-y-2">
                  <label className="flex items-center gap-2"><input type="checkbox" /> Under ₹4,999</label>
                  <label className="flex items-center gap-2"><input type="checkbox" /> ₹5,000 - ₹7,499</label>
                  <label className="flex items-center gap-2"><input type="checkbox" /> ₹7,500 +</label>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <div className="md:col-span-3">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-3">
            {collection.products.map((p) => (
              <Link key={p.id} href={`/products/${p.handle}`} className="group rounded-lg border border-(--color-border) p-4">
                {p.featuredImage?.url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.featuredImage.url} alt={p.title} className="aspect-square w-full rounded-md object-cover" />
                ) : (
                  <div className="aspect-square w-full rounded-md bg-(--color-muted)" />
                )}
                <div className="mt-3 text-sm font-medium">{p.title}</div>
                {p.priceRange?.minVariantPrice?.amount ? (
                  <div className="text-sm text-(--color-muted-foreground)">
                    {p.priceRange.minVariantPrice.amount} {p.priceRange.minVariantPrice.currencyCode}
                  </div>
                ) : null}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

