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
  title: 'अपना भिखारीघाट पोर्टल | Apna Bhikharighat Portal',
  description:
    'Smart Village & Citizen Help Portal for Bhikharighat, Alauli, Khagaria, Bihar — complaints, Bihar Board books, government schemes, helplines and community gallery.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#1f6b4f',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="hi" className={`${hind.variable} ${mukta.variable} bg-background`}>
      <body className="antialiased">
        {children}
        <Toaster richColors position="top-center" />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
