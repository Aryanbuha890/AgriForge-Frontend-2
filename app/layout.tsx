import type React from "react"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "sonner"
import { ErrorBoundary } from "@/components/error-boundary"
import { OfflineIndicator } from "@/components/offline-indicator"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" })

export const metadata: Metadata = {
  metadataBase: new URL("https://www.agriforge.earth"),
  title: "AgriForge AI - KrishiMitra",
  description: "AI-powered farmer support and advisory system",
  generator: "v0.app",
  verification: {
    google: "FPKVDy8KVvBOnJoSE8YMG6a8xXDTVquTkVCupWIcDi0",
  },
  icons: [
    { rel: "icon", url: "/Agriforge_Logo.png", sizes: "any" },
    { rel: "icon", url: "/Agriforge_Logo.png", type: "image/png" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <ErrorBoundary>
          {children}
          <Analytics />
          <Toaster
            position="top-right"
            richColors
            closeButton
            duration={4000}
          />
          <OfflineIndicator />
        </ErrorBoundary>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "AgriForge",
              url: "https://www.agriforge.earth",
              logo: "https://www.agriforge.earth/agriforge-logo.png",
            }),
          }}
        />
      </body>
    </html>
  )
}
