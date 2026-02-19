import './globals.css'
import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
})

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Zertain - AI. Automation. Implementation. Delivered.',
  description: 'Transform your business with intelligent automation. We combine strategy, AI, and automation to modernize how your teams work—driving growth, precision, and speed.',
  keywords: 'AI, automation, integration, business automation, workflow automation, enterprise solutions',
  authors: [{ name: 'Zertain' }],
  openGraph: {
    title: 'Zertain - AI. Automation. Implementation. Delivered.',
    description: 'Transform your business with intelligent automation.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body>{children}</body>
    </html>
  )
}
