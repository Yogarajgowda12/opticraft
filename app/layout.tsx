import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { SiteHeader } from "@/components/site-header"
import { WhatsAppFab } from "@/components/whatsapp-fab"
import { SiteFooter } from "@/components/site-footer"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "Opticraft — Premium Eyewear",
  description: "Opticraft: Discover eyewear for every face. Shop men, women, kids, contact lenses, and top brands.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={<div>Loading...</div>}>
          <SiteHeader />
          <main className="min-h-dvh">{children}</main>
          <SiteFooter />
          <WhatsAppFab />
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
