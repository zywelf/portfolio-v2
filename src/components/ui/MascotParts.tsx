import type { Layer } from '@/data/mascot-holidays'
import { drawPixels, type PixelPart } from '@/lib/pixel-art'

// On the light theme the face is dark, so a dark outline around it would only make it look swollen
const FACE_OUTLINE = 'hidden fill-mascot-outline dark:block'

type PartProps = {
  part?: PixelPart
  color?: string
  outline?: string
  className?: string
}

export function Part({ part, color, outline = FACE_OUTLINE, className }: PartProps) {
  if (!part) return null

  return (
    <g className={className}>
      <path d={part.outline} className={outline} />
      <path d={part.fill} className={color} />
    </g>
  )
}

type BraceBlocksProps = {
  rows: string[]
  brace: string
  colors: string[]
}

// The color blocks of a brace, from the top. Example with 2 colors: rows 1-2 red, 3-4 blue, 5-6 red...
export function BraceBlocks({ rows, brace, colors }: BraceBlocksProps) {
  const top = rows.findIndex((row) => row.includes(brace))

  return colors.map((color, index) => {
    const rowsOfThisColor = rows.map((row, y) => {
      const block = Math.floor((y - top) / 2)
      return block % colors.length === index ? row : ''
    })
    return <path key={color} d={drawPixels(rowsOfThisColor)[brace]?.fill} className={color} />
  })
}

type AccessoryProps = {
  layer?: Layer
  outline?: string
}

// Something worn on a holiday. It is drawn on the whole square, so it starts from its left side
export function Accessory({ layer, outline = 'fill-mascot-outline' }: AccessoryProps) {
  if (!layer) return null
  const parts = drawPixels(layer.rows)

  return (
    <g transform={`translate(-3 ${layer.top - 4})`}>
      {Object.entries(layer.colors).map(([char, color]) => (
        <Part key={char} part={parts[char]} color={color} outline={outline} className={layer.moves?.[char]} />
      ))}
    </g>
  )
}

type FallingPixelsProps = {
  pixels: { x: number; y: number; color: string }[]
}

// Snow or confetti. Each pixel is drawn twice, the second time one square higher, so the fall never stops
export function FallingPixels({ pixels }: FallingPixelsProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      shapeRendering="crispEdges"
      className="absolute top-0 left-0 w-full"
    >
      <g className="motion-safe:animate-fall">
        {pixels.map(({ x, y, color }) => (
          <g key={`${x}-${y}`} className={color}>
            <rect x={x} y={y} width={1} height={1} />
            <rect x={x} y={y - 32} width={1} height={1} />
          </g>
        ))}
      </g>
    </svg>
  )
}
