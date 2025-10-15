import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="border-t border-(--color-border) bg-(--color-secondary)">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-5">
          <div className="space-y-2 md:col-span-2">
            <h3 className="text-sm font-semibold tracking-wide">Opticraft</h3>
            <p className="text-sm text-(--color-muted-foreground)">Premium eyewear curated for every face.</p>
            <div className="mt-3 flex gap-3 text-xs">
              <span className="rounded-full border border-(--color-border) bg-(--color-card) px-3 py-1">Free Shipping</span>
              <span className="rounded-full border border-(--color-border) bg-(--color-card) px-3 py-1">Easy Returns</span>
              <span className="rounded-full border border-(--color-border) bg-(--color-card) px-3 py-1">Authentic</span>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold tracking-wide">Shop</h4>
            <ul className="mt-2 space-y-2 text-sm">
              <li>
                <Link href="/collections/rayban-x-meta">Ray-Ban x Meta</Link>
              </li>
              <li>
                <Link href="/collections/steals-of-the-month">Steals of the Month</Link>
              </li>
              <li>
                <Link href="/collections/men">Men</Link>
              </li>
              <li>
                <Link href="/collections/women">Women</Link>
              </li>
              <li>
                <Link href="/collections/kids">Kids</Link>
              </li>
              <li>
                <Link href="/collections/contact-lenses">Contact Lenses</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold tracking-wide">Brands</h4>
            <ul className="mt-2 space-y-2 text-sm">
              <li>
                <Link href="/collections/brands">Shop by Brand</Link>
              </li>
              <li>
                <a href="#" className="pointer-events-none opacity-60">Ray-Ban</a>
              </li>
              <li>
                <a href="#" className="pointer-events-none opacity-60">Oakley</a>
              </li>
              <li>
                <a href="#" className="pointer-events-none opacity-60">Gucci</a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold tracking-wide">Company</h4>
            <ul className="mt-2 space-y-2 text-sm">
              <li>
                <Link href="/reviews">Customer Reviews</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <a href="#" aria-disabled="true" className="pointer-events-none opacity-60">
                  Store Locator
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-(--color-border) pt-4 text-xs text-(--color-muted-foreground)">
          © {new Date().getFullYear()} Opticraft. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
