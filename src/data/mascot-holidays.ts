import type { MascotHoliday } from '@/types'

type Layer = {
  // Same idea as data/mascot.ts, one character per pixel, but on the whole 32x32 square
  rows: string[]
  // Tailwind class for each character. The last one is drawn on top of the others
  colors: Record<string, string>
  // Characters that move, with their animation
  moves?: Record<string, string>
}

type Outfit = {
  // Colors of the braces, they replace the one of the mood
  left: string
  right: string
  // Worn by the mascot: it floats with it
  accessory: Layer
  // Falls around the mascot, from the top of the square to the bottom, and starts again
  falling?: Layer
  // Color of the snow lying on top of the braces
  snow?: string
}

// How the mascot dresses on each holiday. The face always follows the mood, the holiday only adds to it
export const MASCOT_OUTFITS: Partial<Record<MascotHoliday, Outfit>> = {
  christmas: {
    left: 'fill-mascot-christmas-left',
    right: 'fill-mascot-christmas-right',
    snow: 'fill-slate-200',
    // Hat: h = red cloth, t = white trim, p = pompon
    accessory: {
      rows: [
        '',
        '',
        '.....................pp',
        '..................hhhpp',
        '................hhhhh',
        '..............hhhhhh',
        '............hhhhhhhh',
        '...........hhhhhhhhhh',
        '..........tttttttttttt',
      ],
      colors: { h: 'fill-red-500', t: 'fill-zinc-100', p: 'fill-zinc-100' },
      moves: { p: 'motion-safe:animate-sag' },
    },
    // Snowflakes: white would not show on the light theme, so there they are light blue
    falling: {
      rows: [
        '....................f',
        '.......f',
        '',
        '',
        '',
        '...........................f',
        '..f',
        '',
        '',
        '',
        '',
        '',
        '',
        '............................f',
        '',
        '',
        '',
        '',
        '.f',
        '..............................f',
        '',
        '',
        '....f',
        '',
        '',
        '.............................f',
        '',
        '',
        '...f',
        '',
        '',
        '.........................f',
      ],
      colors: { f: 'fill-sky-300 dark:fill-slate-200' },
    },
  },
}
