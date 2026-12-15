'use client'
import { useEffect, useRef, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { MASCOT_DRAWINGS } from '@/data/mascot'
import { getSwitchedLanguage, setSwitchedLanguage } from '@/lib/language-switch'
import { drawPixels, type PixelPart } from '@/lib/pixel-art'
import { cn } from '@/lib/utils'
import type { MascotMood } from '@/types'
import SpeechBubble, { LETTER_MS } from './SpeechBubble'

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

// How long the bubble stays after the last letter, to have time to read it
const READING_MS = 3000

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

// What the mascot is saying, and the face it makes while saying it
type Line = {
  text: string
  mood: MascotMood
}

type MascotProps = {
  // Where the mascot is: each place has its own greeting
  place: 'hero' | 'contact'
  // Sets the width, the height follows. Use multiples of 32px (size of the drawing) to keep pixels sharp
  className?: string
}

// The site mascot: a face between two braces, floating over its shadow.
// It says hello when the mouse goes over it, when it is tapped, or when it is reached with the Tab key.
// When the language changes it winks and makes a joke about it
export default function Mascot({ place, className }: MascotProps) {
  const t = useTranslations('mascot')
  const locale = useLocale()
  const button = useRef<HTMLButtonElement>(null)
  const [line, setLine] = useState<Line | null>(null)
  const hideTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const mood = line?.mood ?? 'idle'
  const isIdle = mood === 'idle'
  const parts = drawPixels(MASCOT_DRAWINGS[mood])
  const languageLine = t('languageChanged')

  useEffect(() => () => clearTimeout(hideTimer.current), [])

  const say = (newLine: Line) => {
    clearTimeout(hideTimer.current)
    setLine(newLine)
    hideTimer.current = setTimeout(() => setLine(null), newLine.text.length * LETTER_MS + READING_MS)
  }

  const greet = () => {
    if (!line) say({ text: t(`greeting.${place}`), mood: 'idle' })
  }

  useEffect(() => {
    if (getSwitchedLanguage() !== locale) return
    const timer = setTimeout(() => {
      setSwitchedLanguage(null)
      // The site has two mascots: only the one on the screen reacts
      const box = button.current?.getBoundingClientRect()
      if (box && box.bottom > 0 && box.top < window.innerHeight) say({ text: languageLine, mood: 'ironic' })
    })
    return () => clearTimeout(timer)
  }, [locale, languageLine])

  return (
    <div className={cn('relative', className)}>
      {line && (
        <SpeechBubble text={line.text} className="absolute bottom-full left-1/2 -mb-3 -translate-x-1/2" />
      )}
      {/* Always in the page, also when empty: screen readers only announce texts that change */}
      <p aria-live="polite" className="sr-only">
        {line?.text}
      </p>
      <button
        ref={button}
        type="button"
        aria-label={t('label')}
        onMouseEnter={greet}
        onFocus={greet}
        onClick={greet}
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
