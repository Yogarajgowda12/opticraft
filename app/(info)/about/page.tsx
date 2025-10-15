export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-pretty text-3xl font-semibold tracking-tight">About Opticraft</h1>
      <p className="mt-4 leading-6 text-(--color-muted-foreground)">
        India’s destination for premium eyewear, curated for every face.
      </p>
      <div className="mt-8 rounded-xl border border-(--color-border) bg-(--color-secondary) p-5 text-sm">
        <div className="font-semibold">Store Locator</div>
        <p className="mt-1 text-(--color-muted-foreground)">Visit our retail partners and stores across major Indian cities.</p>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-(--color-border) bg-(--color-card) p-3">
            <div className="text-sm font-medium">Mumbai</div>
            <div className="text-xs text-(--color-muted-foreground)">Bandra, Andheri, Powai</div>
          </div>
          <div className="rounded-lg border border-(--color-border) bg-(--color-card) p-3">
            <div className="text-sm font-medium">Delhi NCR</div>
            <div className="text-xs text-(--color-muted-foreground)">Gurgaon, Noida, Saket</div>
          </div>
          <div className="rounded-lg border border-(--color-border) bg-(--color-card) p-3">
            <div className="text-sm font-medium">Bengaluru</div>
            <div className="text-xs text-(--color-muted-foreground)">Indiranagar, Koramangala</div>
          </div>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-(--color-border) bg-(--color-card) p-4 text-sm">
          <div className="font-semibold">Free Shipping</div>
          <p className="mt-1 text-(--color-muted-foreground)">On orders over ₹999 across India.</p>
        </div>
        <div className="rounded-lg border border-(--color-border) bg-(--color-card) p-4 text-sm">
          <div className="font-semibold">Easy Returns</div>
          <p className="mt-1 text-(--color-muted-foreground)">14-day return window, hassle-free.</p>
        </div>
        <div className="rounded-lg border border-(--color-border) bg-(--color-card) p-4 text-sm">
          <div className="font-semibold">Authenticity</div>
          <p className="mt-1 text-(--color-muted-foreground)">100% original products only.</p>
        </div>
      </div>
    </div>
  )
}
