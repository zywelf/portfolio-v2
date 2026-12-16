import type { MascotHoliday } from '@/types'

export type Layer = {
  // Row of the 32x32 square where the drawing starts
  top: number
  // One character per pixel, like in mascot.ts
  rows: string[]
  // Color of each character. The last one is drawn on top
  colors: Record<string, string>
  // Animation of the characters that move
  moves?: Record<string, string>
}

type Outfit = {
  // Colors of the braces. With more than one, the brace is made of colored blocks
  left: string | string[]
  right: string | string[]
  // Worn by the mascot. Example: a hat
  accessory?: Layer
  // Next to the mascot. Example: a broom
  nearby?: Layer
  // Under the eyes and the mouth. Example: a mask
  behindFace?: Layer
  // On top and without outline. Example: pink cheeks
  details?: Layer
  // Snow or confetti, one pixel each
  falling?: { x: number; y: number; color: string }[]
  // Color of the snow on the braces
  snow?: string
}

// Slowly moves by one pixel to the right and back
const SWAY = '[--brace:1px] motion-safe:animate-nudge'

// White snow would not show on the light theme, so there it is light blue
const SNOWFLAKE_COLOR = 'fill-sky-300 dark:fill-slate-200'

// How the mascot dresses on each holiday. The face always follows the mood, the holiday only adds to it
export const MASCOT_OUTFITS: Record<MascotHoliday, Outfit> = {
  newYear: {
    left: 'fill-mascot-new-year',
    right: 'fill-mascot-new-year',
    // Party hat: t = tip, g = gold stripes, p = pink stripes
    accessory: {
      top: 3,
      rows: [
        '...............tt',
        '...............gg',
        '...............pp',
        '..............gggg',
        '.............pppppp',
        '............gggggggg',
      ],
      colors: { g: 'fill-amber-300', p: 'fill-pink-300', t: 'fill-cyan-400' },
    },
    falling: [
      { x: 2, y: 4, color: 'fill-pink-300' },
      { x: 24, y: 5, color: 'fill-red-600' },
      { x: 28, y: 16, color: 'fill-green-600' },
      { x: 5, y: 17, color: 'fill-sky-400' },
      { x: 29, y: 23, color: 'fill-green-600' },
      { x: 1, y: 25, color: 'fill-red-600' },
      { x: 8, y: 28, color: 'fill-pink-300' },
      { x: 26, y: 30, color: 'fill-sky-400' },
    ],
  },
  epiphany: {
    left: 'fill-mascot-epiphany',
    right: 'fill-mascot-epiphany',
    // Witch hat: h = cloth, p = patch, b = orange band, t = tip
    accessory: {
      top: 2,
      rows: [
        '..................ttt',
        '.................ttt',
        '...............hhh',
        '..............pphh',
        '.............hpphhh',
        '............bbbbbbbb',
        '.........hhhhhhhhhhhhhh',
      ],
      colors: { h: 'fill-zinc-600', p: 'fill-yellow-700', b: 'fill-orange-400', t: 'fill-zinc-600' },
      moves: { t: SWAY },
    },
    // Broom: d = stick, e = straw
    nearby: {
      top: 24,
      // prettier-ignore
      rows: [
        '.........dd',
        '.......dd',
        '.....dd',
        'ee.dd',
        'eee',
        'eeee',
      ],
      colors: { d: 'fill-yellow-900', e: 'fill-yellow-300' },
      moves: { d: SWAY, e: SWAY },
    },
  },
  carnival: {
    // Colored blocks, like the suit of Harlequin
    left: ['fill-red-600', 'fill-yellow-300', 'fill-blue-600', 'fill-green-600'],
    right: ['fill-blue-600', 'fill-green-600', 'fill-red-600', 'fill-yellow-300'],
    // Mask: m = purple cloth, f = gold details
    behindFace: {
      top: 10,
      rows: [
        '........mfmmmmmmmmmmmmfm',
        '.........mmmmmmffmmmmmm',
        '.........mmmmmmmmmmmmmm',
        '.........mmmmmmmmmmmmmm',
        '.........mmmmmmmmmmmmmm',
      ],
      colors: { m: 'fill-violet-500', f: 'fill-amber-400' },
    },
    falling: [
      { x: 2, y: 4, color: 'fill-pink-300' },
      { x: 24, y: 5, color: 'fill-red-600' },
      { x: 27, y: 9, color: 'fill-amber-400' },
      { x: 3, y: 12, color: 'fill-amber-400' },
      { x: 28, y: 16, color: 'fill-green-600' },
      { x: 29, y: 23, color: 'fill-green-600' },
      { x: 1, y: 25, color: 'fill-red-600' },
      { x: 8, y: 28, color: 'fill-pink-300' },
      { x: 26, y: 30, color: 'fill-sky-400' },
    ],
  },
  valentine: {
    left: 'fill-mascot-valentine-left',
    right: 'fill-mascot-valentine-right',
    // s = small heart going up, h = big heart
    accessory: {
      top: 3,
      rows: [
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
      top: 2,
      rows: [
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
      top: 2,
      rows: [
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
      top: 3,
      rows: [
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
    // Bunny ears: w = white, p = pink, the capital ones are the tip that bends
    accessory: {
      top: 1,
      rows: [
        '...........www....WWW',
        '...........wpw....WPW',
        '...........wpw....WPW',
        '...........wpw....wpw',
        '...........wpw....wpw',
        '...........wpw....wpw',
        '...........wpw....wpw',
        '...........www....www',
      ],
      colors: {
        w: 'fill-zinc-100',
        p: 'fill-pink-300',
        W: 'fill-zinc-100',
        P: 'fill-pink-300',
      },
      moves: { W: SWAY, P: SWAY },
    },
    // Egg: e = shell, d = dots
    nearby: {
      top: 24,
      rows: [
        '..........................ee',
        '.........................edde',
        '.........................eeee',
        '..........................ee',
      ],
      colors: { e: 'fill-emerald-300', d: 'fill-pink-300' },
      moves: { e: SWAY, d: SWAY },
    },
  },
  liberation: {
    left: 'fill-mascot-liberation-left',
    right: 'fill-mascot-liberation-right',
    // Italian cockade: r = red, w = white, g = green
    accessory: {
      top: 2,
      rows: [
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
      top: 2,
      rows: ['................s'],
      colors: { s: 'fill-red-200' },
      moves: { s: 'motion-safe:animate-shine-around' },
    },
  },
  labourDay: {
    left: 'fill-mascot-labour-day',
    right: 'fill-mascot-labour-day',
    // Safety helmet: h = shell, b = brim
    accessory: {
      top: 4,
      rows: [
        '............hhhhhhhh',
        '...........hhhhhhhhhh',
        '...........hhhhhhhhhh',
        '...........hhhhhhhhhh',
        '.........bbbbbbbbbbbbbb',
      ],
      colors: { h: 'fill-yellow-300', b: 'fill-amber-400' },
    },
    // A light that slides over the helmet
    details: {
      top: 5,
      rows: ['.............s', '.............s'],
      colors: { s: 'fill-zinc-100' },
      moves: { s: 'motion-safe:animate-shine-across' },
    },
  },
  republicDay: {
    left: 'fill-mascot-republic-day-left',
    right: 'fill-mascot-republic-day-right',
    // Colored smoke of the Italian air show: green, white and red.
    // It is 10 pixels wider than the square, so it can slide to the left without showing where it ends
    accessory: {
      top: 1,
      rows: [
        'gg.....ggggg.....ggggg.....ggggg.....ggggg',
        'wwgggggwwwwwgggggwwwwwgggggwwwwwgggggwwwww',
        'rrwwwwwrrrrrwwwwwrrrrrwwwwwrrrrrwwwwwrrrrr',
        '..rrrrr.....rrrrr.....rrrrr.....rrrrr',
      ],
      colors: { g: 'fill-green-600', w: 'fill-zinc-100', r: 'fill-red-600' },
      moves: {
        g: 'motion-safe:animate-trail',
        w: 'motion-safe:animate-trail',
        r: 'motion-safe:animate-trail',
      },
    },
  },
  ferragosto: {
    left: 'fill-mascot-ferragosto-left',
    right: 'fill-mascot-ferragosto-right',
    // Sun: s = disc, r = rays. Sunglasses: f = frame, l = lenses
    accessory: {
      top: 1,
      rows: [
        '........................r....r',
        '.........................ssss',
        '.........................ssss',
        '.........................ssss',
        '.........................ssss',
        '........................r....r',
        '',
        '',
        '',
        '..........ffffffffffff',
        '..........fflllffflllf',
        '..........fllllffllllf',
        '..........fllllffllllf',
        '..........ffffffffffff',
      ],
      colors: { s: 'fill-yellow-300', r: 'fill-amber-400', f: 'fill-zinc-300', l: 'fill-zinc-800' },
      moves: { r: 'motion-safe:animate-rays' },
    },
  },
  programmersDay: {
    left: 'fill-mascot-programmers-day',
    right: 'fill-mascot-programmers-day',
    // Cup: w = china, c = coffee
    accessory: {
      top: 22,
      rows: [
        '.............wcccw',
        '.............wwwwww',
        '.............wwwww.w',
        '.............wwwwww',
        '.............wwwww',
      ],
      colors: { w: 'fill-zinc-100', c: 'fill-yellow-900' },
    },
    // Steam going up
    details: {
      top: 18,
      // prettier-ignore
      rows: [
        '...............s',
        '..............s',
        '...............s',
      ],
      colors: { s: 'fill-mascot-detail' },
      moves: { s: 'motion-safe:animate-snore' },
    },
  },
  halloween: {
    left: 'fill-mascot-halloween-left',
    right: 'fill-mascot-halloween-right',
    // Pumpkin: p = skin, d = dark lines, s = stem. Bat: b = body, u = wings up, n = wings down
    accessory: {
      top: 1,
      rows: [
        '...............ss',
        '...............ss',
        '............pppppppp...uu...uu',
        '...........ppdppppdpp...bbbbb',
        '...........ppdppppdpp..nn.b.nn',
        '...........ppdppppdpp',
        '...........ppdppppdpp',
        '...........pppppppppp',
      ],
      colors: {
        p: 'fill-orange-400',
        d: 'fill-amber-700',
        s: 'fill-green-600',
        u: 'fill-violet-500',
        n: 'fill-violet-500',
        b: 'fill-violet-500',
      },
      moves: { u: 'motion-safe:animate-wings-up', n: 'opacity-0 motion-safe:animate-wings-down' },
    },
  },
  birthday: {
    left: 'fill-mascot-birthday-left',
    right: 'fill-mascot-birthday-right',
    // Candle: c = wax, k = pink stripes, f = flame, t = its tip.
    // Left balloon: l, with h = light and s = string. Right balloon: r, with p = light and q = string
    accessory: {
      top: 1,
      rows: [
        '................t',
        '...............ff',
        '...............ff........rrrr',
        '...............cc........rprr',
        '...............kc........rrrr',
        '..llll.........cc........rrrr',
        '..lhll.........ck........rrrr',
        '..llll.........cc.........q',
        '..llll.....................q',
        '..llll....................q',
        '....s......................q',
        '...s',
      ],
      colors: {
        c: 'fill-zinc-100',
        k: 'fill-pink-300',
        f: 'fill-amber-400',
        t: 'fill-orange-400',
        s: 'fill-zinc-300',
        l: 'fill-sky-400',
        h: 'fill-zinc-100',
        q: 'fill-zinc-300',
        r: 'fill-red-600',
        p: 'fill-pink-300',
      },
      moves: {
        t: '[--brace:-1px] motion-safe:animate-nudge-fast',
        s: 'motion-safe:animate-sag',
        l: 'motion-safe:animate-sag',
        h: 'motion-safe:animate-sag',
        q: 'motion-safe:animate-float-against',
        r: 'motion-safe:animate-float-against',
        p: 'motion-safe:animate-float-against',
      },
    },
  },
  christmas: {
    left: 'fill-mascot-christmas-left',
    right: 'fill-mascot-christmas-right',
    snow: 'fill-slate-200',
    // Hat: h = red cloth, t = white trim, p = pompon
    accessory: {
      top: 2,
      rows: [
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
    falling: [
      { x: 20, y: 0, color: SNOWFLAKE_COLOR },
      { x: 7, y: 1, color: SNOWFLAKE_COLOR },
      { x: 27, y: 5, color: SNOWFLAKE_COLOR },
      { x: 2, y: 6, color: SNOWFLAKE_COLOR },
      { x: 28, y: 13, color: SNOWFLAKE_COLOR },
      { x: 1, y: 18, color: SNOWFLAKE_COLOR },
      { x: 30, y: 19, color: SNOWFLAKE_COLOR },
      { x: 4, y: 22, color: SNOWFLAKE_COLOR },
      { x: 29, y: 25, color: SNOWFLAKE_COLOR },
      { x: 3, y: 28, color: SNOWFLAKE_COLOR },
      { x: 25, y: 31, color: SNOWFLAKE_COLOR },
    ],
  },
}
