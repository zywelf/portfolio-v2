import PixelWipe from '@/components/layout/PixelWipe'
import { ThemeProvider } from '@/components/layout/ThemeProvider'
import { JetBrains_Mono, Pixelify_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import './globals.css'
import type { Metadata } from 'next'

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
})

// Pixel font for titles, used with the font-heading class
const pixelifySans = Pixelify_Sans({
  subsets: ['latin'],
  variable: '--font-pixelify',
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
      className={`${jetBrainsMono.variable} ${pixelifySans.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <PixelWipe />
        <Analytics />
        <SpeedInsights />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
