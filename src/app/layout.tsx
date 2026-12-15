import LanguageTyping from '@/components/layout/LanguageTyping'
import PixelWipe from '@/components/layout/PixelWipe'
import { ThemeProvider } from '@/components/layout/ThemeProvider'
import { jersey10, jetBrainsMono } from '@/fonts'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="it"
      suppressHydrationWarning
      className={`${jetBrainsMono.variable} ${jersey10.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <PixelWipe />
        <LanguageTyping />
        <Analytics />
        <SpeedInsights />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
