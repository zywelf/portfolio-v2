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
  // Small things drawn on top, without outline. Example: pink cheeks, or a light on the accessory
  details?: Layer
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
  valentine: {
    left: 'fill-mascot-valentine-left',
    right: 'fill-mascot-valentine-right',
    // s = small heart going up, h = big heart
    accessory: {
      rows: [
        '',
        '',
        '',
        '.........................h.h',
        '........................hhhhh',
        '.........................hhh',
        '..........................h',
        '...s.s',
        '...sss',
        '....s',
      ],
      colors: { s: 'fill-pink-300', h: 'fill-red-600' },
      moves: { s: 'motion-safe:animate-snore' },
    },
    // b = the pixels that make the big heart bigger at each beat, c = cheeks
    details: {
      rows: [
        '',
        '',
        '........................bb.bb',
        '.......................bb.b.bb',
        '.......................b.....b',
        '........................b...b',
        '.........................b.b',
        '..........................b',
        '',
        '',
        '',
        '',
        '',
        '',
        '..........cc........cc',
      ],
      colors: { b: 'fill-red-600', c: 'fill-pink-300' },
      moves: { b: 'opacity-0 motion-safe:animate-beat' },
    },
  },
  womensDay: {
    left: 'fill-mascot-womens-day-left',
    right: 'fill-mascot-womens-day-right',
    // Mimosa: f = flowers, g = stems
    accessory: {
      rows: [
        '',
        '',
        '.................fff',
        '.................fffff',
        '................ffg.ff',
        '.............ff.ff..ff',
        '.............ff.g.ffff',
        '.............g.g..ff',
        '..............g',
      ],
      colors: { f: 'fill-yellow-300', g: 'fill-green-600' },
      moves: { f: SWAY, g: SWAY },
    },
  },
  piDay: {
    left: 'fill-mascot-pi-day',
    right: 'fill-mascot-pi-day',
    // The golden letter goes down while the mascot goes up
    accessory: {
      rows: [
        '',
        '',
        '',
        '............pppppppp',
        '.............p...p',
        '.............p...p',
        '.............p...p',
        '............p.....p',
      ],
      colors: { p: 'fill-amber-400' },
      moves: { p: 'motion-safe:animate-float-against' },
    },
  },
  easter: {
    left: 'fill-mascot-easter-left',
    right: 'fill-mascot-easter-right',
    // Bunny ears: w = white, p = pink, the capital ones are the tip that bends. Egg: e = shell, d = dots
    accessory: {
      rows: [
        '',
        '...........www....WWW',
        '...........wpw....WPW',
        '...........wpw....WPW',
        '...........wpw....wpw',
        '...........wpw....wpw',
        '...........wpw....wpw',
        '...........wpw....wpw',
        '...........www....www',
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
        '..........................ee',
        '.........................edde',
        '.........................eeee',
        '..........................ee',
      ],
      colors: {
        w: 'fill-zinc-100',
        p: 'fill-pink-300',
        W: 'fill-zinc-100',
        P: 'fill-pink-300',
        e: 'fill-emerald-300',
        d: 'fill-pink-300',
      },
      moves: { W: SWAY, P: SWAY, e: SWAY, d: SWAY },
    },
  },
  liberation: {
    left: 'fill-mascot-liberation-left',
    right: 'fill-mascot-liberation-right',
    // Italian cockade: r = red, w = white, g = green
    accessory: {
      rows: [
        '',
        '',
        '..............rrr',
        '.............rwwwr',
        '.............rwgwr',
        '.............rwwwr',
        '..............rrr',
      ],
      colors: { r: 'fill-red-600', w: 'fill-zinc-100', g: 'fill-green-600' },
    },
    // A light that runs around the red ring
    details: {
      rows: ['', '', '................s'],
      colors: { s: 'fill-red-200' },
      moves: { s: 'motion-safe:animate-shine-around' },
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
