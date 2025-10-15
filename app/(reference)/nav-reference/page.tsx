export default function NavReference() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-semibold">Navigation Reference (Gem Opticians)</h1>
      <p className="mt-2 text-(--color-muted-foreground)">This is a temporary reference only; live navigation will be wired to Shopify collections and products.</p>
      <div className="mt-6 overflow-hidden rounded-xl border border-(--color-border)">
        <img
          src="/images/reference/mobile-nav.png"
          alt="Reference screenshot of mobile navigation drawer"
          className="w-full"
        />
      </div>
    </div>
  )
}
