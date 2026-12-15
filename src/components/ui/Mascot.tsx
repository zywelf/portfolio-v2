import { useTranslations } from 'next-intl'
import { MASCOT_DRAWINGS } from '@/data/mascot'
import { drawPixels, type PixelPart } from '@/lib/pixel-art'
import { cn } from '@/lib/utils'
import type { MascotMood } from '@/types'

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

// The eyes while blinking: one line, at half the height of the open ones
const CLOSED_EYES = drawPixels(MASCOT_DRAWINGS.idle.map((row, y) => (y === 8 ? row : '')))['o']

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

type MascotProps = {
  mood?: MascotMood
  // Sets the width, the height follows. Use multiples of 32px (size of the drawing) to keep pixels sharp
  className?: string
}

// The site mascot: a face between two braces, floating over its shadow
export default function Mascot({ mood = 'idle', className }: MascotProps) {
  const t = useTranslations('mascot')
  const parts = drawPixels(MASCOT_DRAWINGS[mood])
  const isIdle = mood === 'idle'

  return (
    <div className={cn('flex flex-col items-center', className)}>
      {/* The drawing starts at pixel 3, 4 of a 32x32 square: the viewBox puts it back in the middle */}
      <svg
        role="img"
        aria-label={t('label')}
        viewBox="-3 -4 32 32"
        shapeRendering="crispEdges"
        className="w-full motion-safe:animate-float"
      >
        <Part part={parts['{']} color={BRACE_COLORS[mood]} outline="fill-mascot-outline" />
        <Part part={parts['}']} color={BRACE_COLORS[mood]} outline="fill-mascot-outline" />
        <Part part={parts['m']} color="fill-mascot-face" />
        <Part
          part={parts['o']}
          color="fill-mascot-face"
          className={cn(isIdle && 'motion-safe:animate-look')}
        />
        {isIdle && (
          <Part
            part={CLOSED_EYES}
            color="fill-mascot-face"
            className="opacity-0 motion-safe:animate-eyes-closed"
          />
        )}
        <Part part={parts['-']} color="fill-mascot-detail" />
        <Part part={parts['z']} color="fill-mascot-detail" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 16 3"
        shapeRendering="crispEdges"
        className="-mt-[10%] w-1/2 fill-border opacity-60 motion-safe:animate-float-shadow"
      >
        <path d="M4 0h8v1h-8zM1 1h14v1h-14zM4 2h8v1h-8z" />
      </svg>
    </div>
  )
}
