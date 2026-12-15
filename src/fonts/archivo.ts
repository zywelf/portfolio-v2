import localFont from 'next/font/local'

// Text of the Task Manager demo. It has its own file, so only the demo page downloads it.
// One font file holds all the weights
export const archivo = localFont({
  src: [
    { path: './archivo.woff2', weight: '400' },
    { path: './archivo.woff2', weight: '600' },
    { path: './archivo.woff2', weight: '800' },
  ],
  variable: '--font-archivo',
})
