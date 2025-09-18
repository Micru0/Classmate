import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Noto_Sans_Arabic } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { LanguageProvider } from "@/contexts/language-context"
import { EntitlementsProvider } from "@/contexts/entitlements-context"
import "./globals.css"

const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
  display: "swap",
})

export const metadata: Metadata = {
  title: "ClassMate - AI Tutor",
  description: "Kid-friendly AI tutor app for ages 6-14",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} ${notoSansArabic.variable} antialiased`}>
        <LanguageProvider>
          <EntitlementsProvider>
            <Suspense fallback={null}>{children}</Suspense>
          </EntitlementsProvider>
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}
