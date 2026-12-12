import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"
import { Bebas_Neue } from "next/font/google"

const bebasNeue = Bebas_Neue({
  weight: ["400"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bebas-neue",
})

export const metadata: Metadata = {
  title: "Adhiplus - Premium Construction Materials",
  description: "Leading manufacturer of tile adhesive, epoxy, and grout solutions for construction professionals",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${bebasNeue.variable} font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
        <footer className="fixed bottom-0 left-0 right-0 bg-background border-t border-border py-2 text-center text-sm text-muted-foreground">
          A BRAND BY POLESTAR FINECHEM INDIA
        </footer>
      </body>
    </html>
  )
}
