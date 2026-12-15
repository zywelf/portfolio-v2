'use client'
import { useTranslations } from 'next-intl'
import { MASCOT_DRAWINGS, MASCOT_EXTRAS } from '@/data/mascot'
import { MASCOT_OUTFITS, type Layer } from '@/data/mascot-holidays'
import { drawPixels, type PixelPart } from '@/lib/pixel-art'
import { cn } from '@/lib/utils'
import type { MascotMood } from '@/types'
import { useMascot } from '../layout/MascotProvider'
import SpeechBubble from './SpeechBubble'

// Color of the braces for each mood, see the --color-mascot-* names in globals.css
const BRACE_COLORS: Record<MascotMood, string> = {
  idle: 'fill-mascot-idle',
  thinking: 'fill-mascot-thinking',
  happy: 'fill-mascot-happy',
  skeptical: 'fill-mascot-skeptical',
  sad: 'fill-mascot-sad',
  ironic: 'fill-mascot-ironic',
  sleepy: 'fill-mascot-sleepy',
}

// How each mood floats: happy is quick, sad and sleepy are slow
const FLOAT: Record<MascotMood, string> = {
  idle: 'motion-safe:animate-float',
  thinking: 'motion-safe:animate-float',
  happy: 'motion-safe:animate-float-fast',
  skeptical: 'motion-safe:animate-float',
  sad: 'motion-safe:animate-float-slow',
  ironic: 'motion-safe:animate-float',
  sleepy: 'motion-safe:animate-float-slow',
}

const FLOAT_SHADOW: Record<MascotMood, string> = {
  idle: 'motion-safe:animate-float-shadow',
  thinking: 'motion-safe:animate-float-shadow',
  happy: 'motion-safe:animate-float-shadow-fast',
  skeptical: 'motion-safe:animate-float-shadow',
  sad: 'motion-safe:animate-float-shadow-slow',
  ironic: 'motion-safe:animate-float-shadow',
  sleepy: 'motion-safe:animate-float-shadow-slow',
}

// What moves in each mood. The keys are the characters of the drawings in data/mascot.ts, "extra" is for the
// pixels of MASCOT_EXTRAS. --brace is how far a brace goes sideways: negative is left, positive is right
const MOVES: Record<MascotMood, Partial<Record<string, string>>> = {
  idle: { o: 'motion-safe:animate-look', extra: 'motion-safe:animate-eyes-closed' },
  thinking: { o: 'motion-safe:animate-glance', '}': 'motion-safe:animate-tap' },
  happy: {
    o: 'motion-safe:animate-hop',
    '{': '[--brace:-1px] motion-safe:animate-nudge-fast',
    '}': '[--brace:1px] motion-safe:animate-nudge-fast',
  },
  skeptical: {
    o: 'motion-safe:animate-glance',
    '{': '[--brace:1px] motion-safe:animate-nudge',
    '}': '[--brace:-1px] motion-safe:animate-nudge',
  },
  sad: {
    '{': 'motion-safe:animate-sag',
    '}': 'motion-safe:animate-sag',
    extra: 'motion-safe:animate-tear',
  },
  ironic: {
    '{': 'motion-safe:animate-tap',
    w: 'motion-safe:animate-wink',
    extra: 'motion-safe:animate-before-wink',
  },
  sleepy: {
    '{': 'motion-safe:animate-sag',
    '}': 'motion-safe:animate-sag',
    z: 'motion-safe:animate-snore',
    extra: 'motion-safe:animate-peek',
  },
}

// Adds a line of snow on top of both braces: "[" on the left one, "]" on the right one
function addSnow(rows: string[]) {
  const snowy = [...rows]
  for (const [brace, snow] of ['{[', '}]']) {
    const top = rows.findIndex((row) => row.includes(brace))
    snowy[top - 1] = [...snowy[top - 1]].map((char, x) => (rows[top][x] === brace ? snow : char)).join('')
  }
  return snowy
}

// On the light theme the face is dark, so a dark outline around it would only make it look swollen
const FACE_OUTLINE = 'hidden fill-mascot-outline dark:block'

type PartProps = {
  part?: PixelPart
  color: string
  outline?: string
  className?: string
}

function Part({ part, color, outline = FACE_OUTLINE, className }: PartProps) {
  if (!part) return null
  return (
    <g className={className}>
      <path d={part.outline} className={outline} />
      <path d={part.fill} className={color} />
    </g>
  )
}

// The color blocks of a brace, from the top. Example with 2 colors: rows 1-2 red, 3-4 blue, 5-6 red...
function BraceBlocks({ rows, brace, colors }: { rows: string[]; brace: string; colors: string[] }) {
  const top = rows.findIndex((row) => row.includes(brace))
  return colors.map((color, i) => {
    const block = rows.map((row, y) => (Math.floor((y - top) / 2) % colors.length === i ? row : ''))
    return <path key={color} d={drawPixels(block)[brace]?.fill} className={color} />
  })
}

// Something worn on a holiday. It is drawn on the whole square, so it starts from its corner
function Accessory({ layer, outline = 'fill-mascot-outline' }: { layer?: Layer; outline?: string }) {
  if (!layer) return null
  const parts = drawPixels(layer.rows)
  return (
    <g transform="translate(-3 -4)">
      {Object.entries(layer.colors).map(([char, color]) => (
        <Part key={char} part={parts[char]} color={color} outline={outline} className={layer.moves?.[char]} />
      ))}
    </g>
  )
}

type MascotProps = {
  // Where the mascot is: each place has its own greeting
  place: 'hero' | 'contact'
  // Sets the width, the height follows. Use multiples of 32px (size of the drawing) to keep pixels sharp
  className?: string
}

// The site mascot: a face between two braces, floating over its shadow.
// It says hello when the mouse goes over it, when it is tapped, or when it is reached with the Tab key.
// Its mood comes from MascotProvider, which also decides when it sleeps or tells a fun fact
export default function Mascot({ place, className }: MascotProps) {
  const t = useTranslations('mascot')
  const { mood, text, holiday, greet } = useMascot()
  const outfit = holiday ? MASCOT_OUTFITS[holiday] : undefined
  const drawing = MASCOT_DRAWINGS[mood]
  const parts = drawPixels(outfit?.snow ? addSnow(drawing) : drawing)
  const extras = drawPixels(MASCOT_EXTRAS[mood] ?? [])
  const moves = MOVES[mood]
  // Over a mask the eyes are always white, with no outline: dark ones would get lost in it
  const eyes = outfit?.behindFace
    ? { color: 'fill-zinc-100', outline: 'hidden' }
    : { color: 'fill-mascot-face' }
  const falling = drawPixels(outfit?.falling?.rows ?? [])
  // On holidays the first mascot gives its wishes instead of the usual greeting
  const sayHello = () => greet(holiday && place === 'hero' ? t(`holiday.${holiday}`) : t(`greeting.${place}`))

  return (
    <div className={cn('relative', className)}>
      {text && (
        <SpeechBubble
          // A new sentence starts from its first letter
          key={text}
          text={text}
          isLoop={mood === 'thinking'}
          // Higher up on holidays, to leave room for hats
          className={cn('absolute bottom-full left-1/2 -translate-x-1/2', outfit ? 'mb-4' : '-mb-3')}
        />
      )}
      {outfit?.falling && (
        <svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          shapeRendering="crispEdges"
          className="absolute top-0 left-0 w-full"
        >
          <g className="motion-safe:animate-fall">
            {Object.entries(falling).map(([char, { fill }]) => (
              <g key={char} className={outfit.falling?.colors[char]}>
                <path d={fill} />
                <path d={fill} transform="translate(0 -32)" />
              </g>
            ))}
          </g>
        </svg>
      )}
      <button
        data-mascot
        type="button"
        aria-label={t('label')}
        onMouseEnter={sayHello}
        onFocus={sayHello}
        onClick={sayHello}
        className="relative flex w-full cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
      >
        {/* The drawing starts at pixel 3, 4 of a 32x32 square: the viewBox puts it back in the middle */}
        <svg
          aria-hidden="true"
          viewBox="-3 -4 32 32"
          shapeRendering="crispEdges"
          className={cn('w-full', FLOAT[mood])}
        >
          {[
            { brace: '{', snow: '[', color: outfit?.left },
            { brace: '}', snow: ']', color: outfit?.right },
          ].map(({ brace, snow, color }) => (
            <g key={brace} className={moves[brace]}>
              <Part
                part={parts[brace]}
                color={typeof color === 'string' ? color : BRACE_COLORS[mood]}
                outline="fill-mascot-outline"
              />
              {Array.isArray(color) && <BraceBlocks rows={drawing} brace={brace} colors={color} />}
              <Part part={parts[snow]} color={outfit?.snow ?? ''} outline="fill-mascot-outline" />
            </g>
          ))}
          <Accessory layer={outfit?.behindFace} />
          <Part part={parts['m']} color="fill-mascot-face" />
          {['o', 'w'].map((eye) => (
            <Part key={eye} part={parts[eye]} {...eyes} className={moves[eye]} />
          ))}
          {['-', 'z'].map((detail) => (
            <Part key={detail} part={parts[detail]} color="fill-mascot-detail" className={moves[detail]} />
          ))}
          <Part part={extras['o']} {...eyes} className={cn('opacity-0', moves.extra)} />
          <Part part={extras['t']} color="fill-mascot-tear" className={cn('opacity-0', moves.extra)} />
          <Accessory layer={outfit?.accessory} />
          <Accessory layer={outfit?.details} outline="hidden" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 3"
          shapeRendering="crispEdges"
          className={cn('-mt-[10%] w-1/2 fill-border opacity-60', FLOAT_SHADOW[mood])}
        >
          <path d="M4 0h8v1h-8zM1 1h14v1h-14zM4 2h8v1h-8z" />
        </svg>
      </button>
    </div>
  )
}
