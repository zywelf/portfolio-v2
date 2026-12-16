import { MASCOT_DRAWINGS, MASCOT_EXTRAS } from '@/data/mascot'
import { MASCOT_OUTFITS } from '@/data/mascot-holidays'
import { BRACE_COLORS, FLOAT_SPEED, MOOD_SPEED, MOVES } from '@/data/mascot-moves'
import { addSnow } from '@/lib/mascot'
import { drawPixels } from '@/lib/pixel-art'
import { cn } from '@/lib/utils'
import type { MascotHoliday, MascotMood } from '@/types'
import { Accessory, BraceBlocks, Part } from './MascotParts'

type MascotDrawingProps = {
  mood: MascotMood
  holiday: MascotHoliday | null
}

// The mascot and its shadow, with the face of the mood and the clothes of the holiday
export default function MascotDrawing({ mood, holiday }: MascotDrawingProps) {
  const outfit = holiday ? MASCOT_OUTFITS[holiday] : undefined
  const rows = MASCOT_DRAWINGS[mood]
  const parts = drawPixels(outfit?.snow ? addSnow(rows) : rows)
  const extras = MASCOT_EXTRAS[mood]
  const extraParts = drawPixels(extras?.rows ?? [])
  const moves = MOVES[mood]
  const speed = FLOAT_SPEED[MOOD_SPEED[mood] ?? 'normal']

  const braces = [
    { char: '{', snowChar: '[', color: outfit?.left },
    { char: '}', snowChar: ']', color: outfit?.right },
  ]

  // Over a mask the eyes are always white, with no outline: dark ones would get lost in it
  const hasMask = Boolean(outfit?.behindFace)
  const eyeColor = hasMask ? 'fill-zinc-100' : 'fill-mascot-face'
  const eyeOutline = hasMask ? 'hidden' : undefined

  return (
    <>
      {/* The drawing starts at pixel 3, 4 of a 32x32 square: the viewBox puts it back in the middle */}
      <svg
        aria-hidden="true"
        viewBox="-3 -4 32 32"
        shapeRendering="crispEdges"
        className={cn('w-full', speed.mascot)}
      >
        {braces.map(({ char, snowChar, color }) => (
          <g key={char} className={moves[char]}>
            <Part
              part={parts[char]}
              color={typeof color === 'string' ? color : BRACE_COLORS[mood]}
              outline="fill-mascot-outline"
            />
            {Array.isArray(color) && <BraceBlocks rows={rows} brace={char} colors={color} />}
            <Part part={parts[snowChar]} color={outfit?.snow} outline="fill-mascot-outline" />
          </g>
        ))}
        <Accessory layer={outfit?.behindFace} />

        {/* The face. The letters are explained in data/mascot.ts */}
        <Part part={parts['m']} color="fill-mascot-face" />
        <Part part={parts['o']} color={eyeColor} outline={eyeOutline} className={moves['o']} />
        <Part part={parts['w']} color={eyeColor} outline={eyeOutline} className={moves['w']} />
        <Part part={parts['-']} color="fill-mascot-detail" />
        <Part part={parts['z']} color="fill-mascot-detail" className={moves['z']} />
        <g transform={`translate(0 ${extras?.top ?? 0})`}>
          <Part
            part={extraParts['o']}
            color={eyeColor}
            outline={eyeOutline}
            className={cn('opacity-0', moves.extra)}
          />
          <Part part={extraParts['t']} color="fill-mascot-tear" className={cn('opacity-0', moves.extra)} />
        </g>

        <Accessory layer={outfit?.accessory} />
        <Accessory layer={outfit?.nearby} />
        <Accessory layer={outfit?.details} outline="hidden" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 16 3"
        shapeRendering="crispEdges"
        className={cn('-mt-[10%] w-1/2 fill-border opacity-60', speed.shadow)}
      >
        <path d="M4 0h8v1h-8zM1 1h14v1h-14zM4 2h8v1h-8z" />
      </svg>
    </>
  )
}
