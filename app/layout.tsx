import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Top Digital Marketing Agency in Jabalpur | EMERG — Brand, Web & AI Studio',
  description:
    'Top digital marketing agency in Jabalpur. EMERG delivers high-ROI performance marketing, viral Instagram reels, custom websites, SEO & AI automation. Grow your business today.',
  keywords: [
    'top digital marketing in jabalpur',
    'best digital marketing agency in jabalpur',
    'digital marketing company in jabalpur',
    'social media marketing jabalpur',
    'website development company in jabalpur',
    'SEO agency in jabalpur',
    'AI automation jabalpur',
    'EMERG Jabalpur',
  ],
  metadataBase: new URL('https://emerg.co.in'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Top Digital Marketing Agency in Jabalpur | EMERG',
    description:
      'EMERG is Jabalpur’s premier creative and performance marketing studio. Performance ads, viral reels, custom websites, local SEO & AI workflows.',
    url: 'https://emerg.co.in',
    siteName: 'EMERG — Top Digital Marketing Agency in Jabalpur',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/hero_section.jpg',
        width: 1600,
        height: 900,
        alt: 'EMERG — Top Digital Marketing Agency in Jabalpur, Madhya Pradesh',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Top Digital Marketing Agency in Jabalpur | EMERG',
    description:
      'Top digital marketing agency in Jabalpur. Performance marketing, viral reels, custom websites, local SEO & AI workflows.',
    images: ['/hero_section.jpg'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/assets/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/assets/apple-touch-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
