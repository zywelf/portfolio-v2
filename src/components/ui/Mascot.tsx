'use client'
import { useTranslations } from 'next-intl'
import { MASCOT_DRAWINGS } from '@/data/mascot'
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
  const { mood, text, greet } = useMascot()
  const isIdle = mood === 'idle'
  const parts = drawPixels(MASCOT_DRAWINGS[mood])
  const sayHello = () => greet(t(`greeting.${place}`))

  return (
    <div className={cn('relative', className)}>
      {text && (
        <SpeechBubble
          // A new sentence starts from its first letter
          key={text}
          text={text}
          isLoop={mood === 'thinking'}
          className="absolute bottom-full left-1/2 -mb-3 -translate-x-1/2"
        />
      )}
      <button
        data-mascot
        type="button"
        aria-label={t('label')}
        onMouseEnter={sayHello}
        onFocus={sayHello}
        onClick={sayHello}
        className="flex w-full cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
      >
        {/* The drawing starts at pixel 3, 4 of a 32x32 square: the viewBox puts it back in the middle */}
        <svg
          aria-hidden="true"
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
      </button>
    </div>
  )
}
