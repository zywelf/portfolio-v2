import localFont from 'next/font/local'

// The font files live in this folder instead of being downloaded from Google at every build:
// when Google answers in an unexpected way, the whole deployment fails

// Text of the whole site
export const jetBrainsMono = localFont({
  src: './jetbrains-mono.woff2',
  weight: '100 800',
  variable: '--font-jetbrains',
})

// Pixel font for titles, used with the font-heading class. It is already thick and has a single weight:
// don't add font-bold to it, or the browser draws a fake, blurry bold
export const jersey10 = localFont({
  src: './jersey-10.woff2',
  weight: '400',
  variable: '--font-jersey',
})
