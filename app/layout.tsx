import { Geist } from "next/font/google"
import type { Metadata } from "next"
import type React from "react"
import "./globals.css"

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
})

export const metadata: Metadata = {
  title: "Joshqin Alimboyev - Full-Stack JS/TS Developer",
  description: "Full-Stack Developer from Uzbekistan specializing in React, Next.js, and modern web technologies."
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
