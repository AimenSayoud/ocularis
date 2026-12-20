import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import './globals.css'
import { ResponsiveDevBadge } from '@/components/dev/ResponsiveDevBadge'
import { DynamicThemeColor } from '@/components/mobile/DynamicThemeColor'

export const metadata: Metadata = {
  metadataBase: new URL('https://ocularis.app'),
  title: 'Ocularis — Use your phone with intention',
  description:
    'A calm, protective layer between you and the pull of your screen. 100% on-device, offline-first digital wellbeing without scores, shame, or guilt loops.',
  keywords: [
    'digital wellbeing',
    'screen time app',
    'app blocker alternative',
    'mindful phone use',
    'intentional living',
    'anti streak habit tracker',
    'android digital wellbeing',
    '20-20-20 eye rest rule',
  ],
  authors: [{ name: 'Ocularis' }],
  creator: 'Ocularis',
  icons: {
    icon: '/icon.svg',
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'Ocularis — Use your phone with intention',
    description:
      'Digital wellbeing, without the drama. Gentle behavioral levers that protect your attention without turning your day into a performance.',
    url: 'https://ocularis.app',
    siteName: 'Ocularis',
    images: [
      {
        url: '/cover.jpg',
        width: 1280,
        height: 720,
        alt: 'Ocularis — Intentional Focus & Eye Care for Android',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ocularis — Use your phone with intention',
    description: 'Digital wellbeing, without the drama. 100% on-device and private.',
    images: ['/cover.jpg'],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  colorScheme: 'dark',
  themeColor: '#0b0d0e',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Ocularis',
  operatingSystem: 'Android',
  applicationCategory: 'HealthApplication',
  description:
    'A calm, protective layer between you and the pull of your screen. Ocularis helps you make room for what you meant to do.',
  offers: {
    '@type': 'Offer',
    price: '0.00',
    priceCurrency: 'USD',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark bg-[var(--background)]">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=DM+Serif+Display:ital@0;1&display=swap"
          rel="stylesheet"
        />
        <Script
          id="schema-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased selection:bg-[var(--moss)] selection:text-[#0b0d0e]">
        <DynamicThemeColor />
        {children}
        <ResponsiveDevBadge />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
