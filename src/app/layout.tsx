import LanguageTyping from '@/components/layout/LanguageTyping'
import PixelWipe from '@/components/layout/PixelWipe'
import { ThemeProvider } from '@/components/layout/ThemeProvider'
import { Jersey_10, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import './globals.css'
import type { Metadata } from 'next'

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
})

// Pixel font for titles, used with the font-heading class. It is already thick and has a single weight:
// don't add font-bold to it, or the browser draws a fake, blurry bold
const jersey10 = Jersey_10({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-jersey',
})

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
