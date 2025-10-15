export default function ReviewsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-pretty text-3xl font-semibold tracking-tight">Customer Reviews</h1>
      <div className="mt-6 space-y-4">
        <blockquote className="rounded-lg border border-(--color-border) bg-(--color-card) p-4">
          <p className="leading-6">“Love the fit and clarity. Great service!”</p>
          <footer className="mt-2 text-sm text-(--color-muted-foreground)">— Happy Customer</footer>
        </blockquote>
        <blockquote className="rounded-lg border border-(--color-border) bg-(--color-card) p-4">
          <p className="leading-6">“Fast delivery and stylish frames.”</p>
          <footer className="mt-2 text-sm text-(--color-muted-foreground)">— Another Customer</footer>
        </blockquote>
      </div>
    </div>
  )
}
