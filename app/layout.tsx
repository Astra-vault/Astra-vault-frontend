import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { GeistMono } from "geist/font/mono"
import { GeistSans } from "geist/font/sans"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "AstraVault — Tokenize the Stars, Save the Planet",
  description:
    "Privacy-first decentralized platform for tokenization of space economy RWAs and climate assets on Stellar. Trade satellite data, orbital compute, carbon credits, and green bonds with zero-knowledge privacy.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
