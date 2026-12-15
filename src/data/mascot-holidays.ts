import type { MascotHoliday } from '@/types'

export type Layer = {
  // Same idea as data/mascot.ts, one character per pixel, but on the whole 32x32 square
  rows: string[]
  // Tailwind class for each character. The last one is drawn on top of the others
  colors: Record<string, string>
  // Characters that move, with their animation
  moves?: Record<string, string>
}

type Outfit = {
  // Colors of the braces, they replace the one of the mood.
  // With more than one color the brace is made of blocks, two pixels tall each, and the colors repeat
  left: string | string[]
  right: string | string[]
  // Worn by the mascot: it floats with it
  accessory?: Layer
  // Same, but drawn under the eyes and the mouth. Example: a mask
  behindFace?: Layer
  // Falls around the mascot, from the top of the square to the bottom, and starts again
  falling?: Layer
  // Color of the snow lying on top of the braces
  snow?: string
}

const CONFETTI_COLORS = {
  r: 'fill-red-600',
  g: 'fill-green-600',
  b: 'fill-sky-400',
  p: 'fill-pink-300',
  y: 'fill-amber-400',
}

// Slowly moves by one pixel to the right and back
const SWAY = '[--brace:1px] motion-safe:animate-nudge'

// How the mascot dresses on each holiday. The face always follows the mood, the holiday only adds to it
export const MASCOT_OUTFITS: Partial<Record<MascotHoliday, Outfit>> = {
  newYear: {
    left: 'fill-mascot-new-year',
    right: 'fill-mascot-new-year',
    // Party hat: t = tip, g = gold stripes, p = pink stripes
    accessory: {
      rows: [
        '',
        '',
        '',
        '...............tt',
        '...............gg',
        '...............pp',
        '..............gggg',
        '.............pppppp',
        '............gggggggg',
      ],
      colors: { g: 'fill-amber-300', p: 'fill-pink-300', t: 'fill-cyan-400' },
    },
    falling: {
      rows: [
        '',
        '',
        '',
        '',
        '..p',
        '........................r',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '............................g',
        '.....b',
        '',
        '',
        '',
        '',
        '',
        '.............................g',
        '',
        '.r',
        '',
        '',
        '........p',
        '',
        '..........................b',
      ],
      colors: CONFETTI_COLORS,
    },
  },
  epiphany: {
    left: 'fill-mascot-epiphany',
    right: 'fill-mascot-epiphany',
    // Witch hat: h = cloth, p = patch, b = orange band, t = tip. Broom: d = stick, e = straw
    accessory: {
      rows: [
        '',
        '',
        '..................ttt',
        '.................ttt',
        '...............hhh',
        '..............pphh',
        '.............hpphhh',
        '............bbbbbbbb',
        '.........hhhhhhhhhhhhhh',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '.........dd',
        '.......dd',
        '.....dd',
        'ee.dd',
        'eee',
        'eeee',
      ],
      colors: {
        h: 'fill-zinc-600',
        p: 'fill-yellow-700',
        b: 'fill-orange-400',
        d: 'fill-yellow-900',
        e: 'fill-yellow-300',
        t: 'fill-zinc-600',
      },
      moves: { t: SWAY, d: SWAY, e: SWAY },
    },
  },
  carnival: {
    // Colored blocks, like the suit of Harlequin
    left: ['fill-red-600', 'fill-yellow-300', 'fill-blue-600', 'fill-green-600'],
    right: ['fill-blue-600', 'fill-green-600', 'fill-red-600', 'fill-yellow-300'],
    // Mask: m = purple cloth, f = gold details
    behindFace: {
      rows: [
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '........mfmmmmmmmmmmmmfm',
        '.........mmmmmmffmmmmmm',
        '.........mmmmmmmmmmmmmm',
        '.........mmmmmmmmmmmmmm',
        '.........mmmmmmmmmmmmmm',
      ],
      colors: { m: 'fill-violet-500', f: 'fill-amber-400' },
    },
    falling: {
      rows: [
        '',
        '',
        '',
        '',
        '..p',
        '........................r',
        '',
        '',
        '',
        '...........................y',
        '',
        '',
        '...y',
        '',
        '',
        '',
        '............................g',
        '',
        '',
        '',
        '',
        '',
        '',
        '.............................g',
        '',
        '.r',
        '',
        '',
        '........p',
        '',
        '..........................b',
      ],
      colors: CONFETTI_COLORS,
    },
  },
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
