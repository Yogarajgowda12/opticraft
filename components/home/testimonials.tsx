type Review = { id: string; name: string; text: string }

const reviews: Review[] = [
  { id: "r1", name: "Aarav", text: "Great selection and quick delivery. Frames feel premium." },
  { id: "r2", name: "Mira", text: "Loved the styling help. Blue light lenses are amazing!" },
  { id: "r3", name: "Kabir", text: "Smooth experience, excellent packaging. Will return." },
]

export function Testimonials() {
  return (
    <div>
      <h2 className="text-pretty text-2xl font-semibold tracking-tight md:text-3xl">Customer Reviews</h2>
      <p className="mt-2 leading-6 text-(--color-muted-foreground)">What people say about Opticraft.</p>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        {reviews.map((r) => (
          <figure key={r.id} className="rounded-xl border border-(--color-border) bg-(--color-card) p-5">
            <blockquote className="text-sm leading-6 text-(--color-foreground)">&ldquo;{r.text}&rdquo;</blockquote>
            <figcaption className="mt-3 text-sm font-medium">— {r.name}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}
