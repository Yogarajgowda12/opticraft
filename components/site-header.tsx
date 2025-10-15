"use client"

import Link from "next/link"
import { useState } from "react"
import { MobileNavDrawer } from "./mobile-nav-drawer"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 w-full border-b border-(--color-border) bg-(--color-background)/90 backdrop-blur">
      {/* site-wide offers banner */}
      <div className="hidden w-full items-center justify-center bg-(--color-accent) px-4 py-1 text-center text-xs font-medium text-(--color-accent-foreground) md:flex">
        Festive Offers: Buy 1 Get 1 on select lenses · Free Shipping over ₹999
      </div>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <button
            aria-label="Open menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-(--color-border) bg-(--color-card) md:hidden"
            onClick={() => setOpen(true)}
          >
            <span className="sr-only">{"Open menu"}</span>
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
          <Link href="/" className={cn("text-lg font-semibold tracking-tight")}>
            Opticraft
          </Link>
        </div>

        <nav className="hidden items-center gap-6 md:flex">
          {[
            { label: "RAY-BAN X META", href: "/collections/rayban-x-meta" },
            { label: "STEALS OF THE MONTH", href: "/collections/steals-of-the-month" },
            { label: "MEN", href: "/collections/men" },
            { label: "WOMEN", href: "/collections/women" },
            { label: "SHOP BY BRAND", href: "/collections/brands" },
            { label: "KIDS", href: "/collections/kids" },
            { label: "CONTACT LENSES", href: "/collections/contact-lenses" },
            { label: "REVIEWS", href: "/reviews" },
            { label: "ABOUT", href: "/about" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-(--color-foreground)/80 transition-colors hover:text-(--color-foreground)"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/cart"
            className="inline-flex items-center rounded-full bg-(--color-accent) px-3 py-1.5 text-sm font-medium text-(--color-accent-foreground)"
          >
            Cart
          </Link>
        </div>
      </div>

      <MobileNavDrawer open={open} onClose={() => setOpen(false)} />
    </header>
  )
}
