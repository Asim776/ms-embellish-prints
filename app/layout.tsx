import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Montserrat, Geist_Mono } from 'next/font/google'
import './globals.css'

// Elegant serif for headings
const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
})

// Refined sans-serif for body copy and letter-spaced labels
const montserrat = Montserrat({
  variable: '--font-montserrat',
  subsets: ['latin'],
  display: 'swap',
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Ms. Embellish Prints | Custom Wedding & Event Card Printing',
  description:
    'Exquisite custom-printed cards for life\u2019s beautiful moments \u2014 wedding invitations, birthday, engagement, baby shower, anniversary and corporate event cards. Personalised, premium and crafted with love.',
  generator: 'v0.app',
  keywords: [
    'wedding invitations',
    'custom cards',
    'birthday cards',
    'engagement invitations',
    'baby shower cards',
    'event stationery',
    'card printing',
  ],
}

export const viewport: Viewport = {
  themeColor: '#c77b9c',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${montserrat.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
