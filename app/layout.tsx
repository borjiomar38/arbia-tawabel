import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "توابل أصيلة وهريسة تونسية | Épices & harissa tunisienne",
  description:
    "توابل مطحونة طازجة وهريسة تونسية مع توصيل سريع داخل تونس. اطلب عبر واتساب. | Épices moulues fraîches et harissa tunisienne avec livraison rapide en Tunisie.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
