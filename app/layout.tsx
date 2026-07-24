import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Poppins } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
})

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Sunshine Real Estate & Marketing | Real Estate Marketing in Hyderabad',
  description: 'Sunshine Real Estate & Marketing is a trusted Hyderabad real estate marketing firm offering project marketing, channel partner support, and verified buyer reach.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/Sunshine Logo Final-01-01 (1).png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/Sunshine Logo Final-01-01 (1).png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/Sunshine Logo Final-01-01 (1).png',
        type: 'image/png',
      },
    ],
    apple: '/Sunshine Logo Final-01-01 (1).png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FFFFFF' },
    { media: '(prefers-color-scheme: dark)', color: '#0F172A' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable}`}>
      <body className="antialiased bg-background text-foreground font-sans">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
