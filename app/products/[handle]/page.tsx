import { getProductByHandle } from "@/lib/shopify"

type Props = { params: { handle: string } }

export default async function ProductPage({ params }: Props) {
  const product = await getProductByHandle(params.handle)
  if (!product) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-2xl font-semibold">Product not found</h1>
        <p className="mt-2 text-(--color-muted-foreground)">We couldn't find this product.</p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div>
          {product.featuredImage?.url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={product.featuredImage.url} alt={product.title} className="w-full rounded-md" />
          ) : (
            <div className="aspect-square w-full rounded-md bg-(--color-muted)" />
          )}
        </div>
        <div>
          <h1 className="text-2xl font-semibold">{product.title}</h1>
          {product.priceRange?.minVariantPrice?.amount ? (
            <div className="mt-2 text-lg font-medium">
              {product.priceRange.minVariantPrice.amount} {product.priceRange.minVariantPrice.currencyCode}
            </div>
          ) : null}

          {/* CTA */}
          <div className="mt-6 flex gap-3">
            <button className="inline-flex items-center rounded-full bg-(--color-primary) px-5 py-2 text-sm font-medium text-(--color-primary-foreground)">
              Add to Cart
            </button>
            <button className="inline-flex items-center rounded-full border border-(--color-border) bg-(--color-card) px-5 py-2 text-sm font-medium">
              Buy Now
            </button>
          </div>

          {/* Product highlights */}
          <ul className="mt-6 list-disc space-y-1 pl-5 text-sm text-(--color-muted-foreground)">
            <li>Free shipping on orders over ₹999</li>
            <li>14-day easy returns</li>
            <li>1-year manufacturer warranty</li>
          </ul>
        </div>
      </div>

      {/* Tabs: Description / Specs / Care */}
      <div className="mt-10">
        <div className="flex gap-6 border-b border-(--color-border)">
          <button className="border-b-2 border-(--color-foreground) px-1 pb-3 text-sm font-medium">Description</button>
          <button className="px-1 pb-3 text-sm font-medium text-(--color-muted-foreground)">Specifications</button>
          <button className="px-1 pb-3 text-sm font-medium text-(--color-muted-foreground)">Care</button>
        </div>
        <div className="prose mt-6 max-w-none">
          {product.description ? (
            <div dangerouslySetInnerHTML={{ __html: product.description }} />
          ) : (
            <p>Classic, comfortable, and durable eyewear designed for everyday style.</p>
          )}
          <h3>Specifications</h3>
          <ul>
            <li>Frame Material: Acetate/Metal</li>
            <li>Lens Width: 52 mm</li>
            <li>Bridge: 18 mm</li>
            <li>Temple: 140 mm</li>
          </ul>
          <h3>Care Instructions</h3>
          <p>Clean with microfiber cloth. Avoid harsh chemicals. Store in case when not in use.</p>
        </div>
      </div>
    </div>
  )
}

