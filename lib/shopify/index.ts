// Local stubbed data replacing Shopify API usage

export type ShopifyCollection = {
  id: string
  handle: string
  title: string
  image?: { url: string | null } | null
}

export type ShopifyProduct = {
  id: string
  handle: string
  title: string
  description?: string | null
  featuredImage?: { url: string | null } | null
  priceRange?: { minVariantPrice: { amount: string; currencyCode: string } }
}

const localProducts: ShopifyProduct[] = [
  {
    id: "p1",
    handle: "opticraft-classic-01",
    title: "Opticraft Classic 01",
    description: "Classic full-rim rectangle frame with lightweight build.",
    featuredImage: { url: "/eyewear-classic-01.jpg" },
    priceRange: { minVariantPrice: { amount: "4990", currencyCode: "INR" } },
  },
  {
    id: "p2",
    handle: "opticraft-classic-02",
    title: "Opticraft Classic 02",
    description: "Timeless acetate frame for daily comfort.",
    featuredImage: { url: "/eyewear-classic-02.jpg" },
    priceRange: { minVariantPrice: { amount: "5490", currencyCode: "INR" } },
  },
  {
    id: "p3",
    handle: "opticraft-sport-01",
    title: "Opticraft Sport 01",
    description: "Wrap-around sporty design with UV protection.",
    featuredImage: { url: "/eyewear-sport-01.jpg" },
    priceRange: { minVariantPrice: { amount: "6990", currencyCode: "INR" } },
  },
  {
    id: "p4",
    handle: "opticraft-retro-01",
    title: "Opticraft Retro 01",
    description: "Retro-inspired round metal frame.",
    featuredImage: { url: "/eyewear-retro-01.jpg" },
    priceRange: { minVariantPrice: { amount: "5990", currencyCode: "INR" } },
  },
  {
    id: "p5",
    handle: "opticraft-blueguard",
    title: "Opticraft BlueGuard",
    description: "Blue-light blocking lenses for screen comfort.",
    featuredImage: { url: "/eyewear-blue-light.jpg" },
    priceRange: { minVariantPrice: { amount: "3990", currencyCode: "INR" } },
  },
]

const localCollections: Array<{
  id: string
  handle: string
  title: string
  productHandles: string[]
}> = [
  {
    id: "c1",
    handle: "bestsellers",
    title: "Bestsellers",
    productHandles: ["opticraft-classic-01", "opticraft-classic-02", "opticraft-sport-01"],
  },
  {
    id: "c2",
    handle: "new-arrivals",
    title: "New Arrivals",
    productHandles: ["opticraft-retro-01", "opticraft-blueguard"],
  },
  // Homepage category handles to avoid 404s
  { id: "c3", handle: "rayban-x-meta", title: "RAY-BAN X META", productHandles: ["opticraft-classic-01"] },
  { id: "c4", handle: "steals-of-the-month", title: "Steals of the Month", productHandles: ["opticraft-blueguard"] },
  { id: "c5", handle: "men", title: "Men", productHandles: ["opticraft-classic-01", "opticraft-sport-01"] },
  { id: "c6", handle: "women", title: "Women", productHandles: ["opticraft-classic-02", "opticraft-retro-01"] },
  { id: "c7", handle: "kids", title: "Kids", productHandles: ["opticraft-blueguard"] },
  { id: "c8", handle: "brands", title: "Shop by Brand", productHandles: ["opticraft-retro-01", "opticraft-sport-01"] },
  { id: "c9", handle: "contact-lenses", title: "Contact Lenses", productHandles: [] },
]

export async function getFeaturedCollections(): Promise<Array<{ id: string; handle: string; title: string }>> {
  return localCollections.map((c) => ({ id: c.id, handle: c.handle, title: c.title }))
}

export async function getCollectionByHandle(handle: string): Promise<{
  id: string
  handle: string
  title: string
  products: ShopifyProduct[]
} | null> {
  const c = localCollections.find((c) => c.handle === handle)
  if (!c) return null
  const products = c.productHandles
    .map((ph) => localProducts.find((p) => p.handle === ph))
    .filter(Boolean) as ShopifyProduct[]
  return { id: c.id, handle: c.handle, title: c.title, products }
}

export async function getProductByHandle(handle: string): Promise<ShopifyProduct | null> {
  return localProducts.find((p) => p.handle === handle) ?? null
}
