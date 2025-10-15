"use client"

import Link from "next/link"
import { useEffect } from "react"

type Props = {
  open: boolean
  onClose: () => void
}

const SECTIONS = [
  { label: "RAY-BAN X META", href: "/collections/rayban-x-meta" },
  { label: "STEALS OF THE MONTH", href: "/collections/steals-of-the-month", expandable: true },
  { label: "MEN", href: "/collections/men", expandable: true },
  { label: "WOMEN", href: "/collections/women", expandable: true },
  { label: "SHOP BY BRAND", href: "/collections/brands", expandable: true },
  { label: "KIDS", href: "/collections/kids" },
  { label: "CONTACT LENSES", href: "/collections/contact-lenses" },
  { label: "CUSTOMER REVIEWS", href: "/reviews" },
  { label: "ABOUT", href: "/about", expandable: true },
]

export function MobileNavDrawer({ open, onClose }: Props) {
  // prevent background scroll when open
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  if (!open) return null

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50" onClick={onClose}>
      <div className="absolute inset-0 bg-black/40" />
      <aside
        className="absolute inset-y-0 right-0 w-[88%] max-w-sm overflow-y-auto border-l border-(--color-border) bg-(--color-secondary) p-4 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="mb-2 flex items-center justify-between">
          <span className="text-sm font-medium tracking-wide">Menu</span>
          <button
            aria-label="Close menu"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-(--color-border) bg-(--color-card)"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        <nav className="mt-2">
          <ul className="divide-y divide-(--color-border)">
            {SECTIONS.map((s) => (
              <li key={s.label}>
                <Link
                  href={s.href}
                  className="flex items-center justify-between py-4 text-(--color-foreground)"
                  onClick={onClose}
                >
                  <span className="text-sm font-medium tracking-wide">{s.label}</span>
                  {s.expandable ? (
                    <span aria-hidden="true" className="text-sm">
                      +
                    </span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* gold floating button analog */}
        <div className="pointer-events-none fixed bottom-24 left-4">
          <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-(--color-accent) px-4 py-2 text-sm font-medium text-(--color-accent-foreground) shadow">
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M6 6h15l-2 8H7L6 6zm0 0L5 3H3"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M7 19a1 1 0 100-2 1 1 0 000 2zm10 0a1 1 0 100-2 1 1 0 000 2z" fill="currentColor" />
            </svg>
            GEMs
          </div>
        </div>

        <footer className="mt-8 space-x-4 text-(--color-muted-foreground)">
          <span className="text-xs">Account</span>
        </footer>
      </aside>
    </div>
  )
}
