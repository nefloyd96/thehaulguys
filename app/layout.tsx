import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Archivo, Inter } from 'next/font/google'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'
import { AiPhotoQuote } from '@/components/site/ai-photo-quote'
import { MobileCallBar } from '@/components/site/mobile-call-bar'
import './globals.css'

const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo',
  weight: ['600', '700', '800', '900'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: {
    default: 'TheHaulGuys | Junk Removal Springfield, MO | Flat Rates from $95',
    template: '%s | TheHaulGuys Springfield, MO',
  },
  description:
    'Flat Rates, Fast Hauls, No B.S. Springfield, MO junk removal, trailer drop-off, clean outs and light demolition within a 50-mile radius. Starting at $95. Call 417-501-9034.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#1E3A8A',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`bg-background ${archivo.variable} ${inter.variable}`}>
      <body className="pb-20 antialiased md:pb-0">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <AiPhotoQuote />
        <MobileCallBar />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
