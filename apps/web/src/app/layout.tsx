import './globals.css'
import type { Metadata } from 'next'
import { ReactNode } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Pointlesshipping — Ship Random Joy',
  description: 'A humor e‑commerce site that ships delightfully random items and weird packing fillers.',
  icons: [{ rel: 'icon', url: '/favicon.svg' }],
  openGraph: {
    title: 'Pointlesshipping',
    description: 'Ship chaos responsibly.',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    siteName: 'Pointlesshipping',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Pointlesshipping',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-confetti">
        <Header />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  )
}
