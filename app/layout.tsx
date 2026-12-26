import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Hind, Mukta } from 'next/font/google'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const hind = Hind({
  subsets: ['latin', 'devanagari'],
  weight: ['400', '500', '600'],
  variable: '--font-hind',
})

const mukta = Mukta({
  subsets: ['latin', 'devanagari'],
  weight: ['600', '700', '800'],
  variable: '--font-mukta',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://bhikharighat-village-portal.vercel.app'),
  title: {
    default: 'Apna Bhikharighat Portal | अपना भिखारीघाट पोर्टल (Alauli, Khagaria)',
    template: '%s | Apna Bhikharighat Portal',
  },
  description:
    'अपना भिखारीघाट पोर्टल (Apna Bhikharighat Portal) - Bhikharighat, Alauli, Khagaria, Bihar का स्मार्ट ग्राम पोर्टल। शिकायत निवारण, सरकारी योजनाएं, सड़क और नाली निर्माण कार्य, बिहार बोर्ड किताबें (PDF) व हेल्पलाइन नंबर।',
  keywords: [
    'Apna Bhikharighat Portal',
    'Bhikharighat',
    'Bhikharighat Alauli Khagaria',
    'Bhikharighat Village Portal',
    'अपना भिखारीघाट पोर्टल',
    'भिखारीघाट अलौली खगड़िया',
    'Bhikharighat Bihar',
    'Prashant Kumar Bhikharighat',
  ],
  authors: [{ name: 'Prashant Kumar' }],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Apna Bhikharighat Portal | अपना भिखारीघाट पोर्टल',
    description:
      'Bhikharighat, Alauli, Khagaria, Bihar — शिकायत निवारण, सरकारी योजनाएं, बिहार बोर्ड किताबें व पंचायत सहायता पोर्टल।',
    url: 'https://bhikharighat-village-portal.vercel.app/',
    siteName: 'Apna Bhikharighat Portal',
    locale: 'hi_IN',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#1f6b4f',
  colorScheme: 'light',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Apna Bhikharighat Portal',
  alternateName: 'अपना भिखारीघाट पोर्टल',
  url: 'https://bhikharighat-village-portal.vercel.app/',
  description:
    'Smart Village & Citizen Help Portal for Bhikharighat, Alauli, Khagaria, Bihar.',
  areaServed: {
    '@type': 'Place',
    name: 'Bhikharighat, Alauli, Khagaria, Bihar, India',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="hi" className={`${hind.variable} ${mukta.variable} bg-background`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        {children}
        <Toaster richColors position="top-center" />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
