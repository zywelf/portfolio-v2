'use client'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

// Time between one letter and the next
export const LETTER_MS = 35
// Slower time for texts that repeat, like the dots while thinking
const LOOP_LETTER_MS = 300

type SpeechBubbleProps = {
  text: string
  // Starts again from the first letter once finished. Example: "." ".." "..." "."
  isLoop?: boolean
  className?: string
}

// Pixel speech bubble with the tip pointing down. The text is typed letter by letter, like in a terminal.
// Hidden from screen readers, which would hear it one letter at a time: who uses it gives them the full text.
export default function SpeechBubble({ text, isLoop = false, className }: SpeechBubbleProps) {
  const [typed, setTyped] = useState(0)

  useEffect(() => {
    // With reduced motion the whole text appears at once
    const isStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const typeLetter = () => {
      setTyped((prev) => {
        if (isStill) return text.length
        if (prev < text.length) return prev + 1
        return isLoop ? 1 : prev
      })
    }

    const timer = setInterval(typeLetter, isLoop ? LOOP_LETTER_MS : LETTER_MS)
    return () => clearInterval(timer)
  }, [text, isLoop])

  return (
    <div
      aria-hidden="true"
      className={cn(
        'w-max max-w-60 bg-bubble px-3 py-2 text-center text-sm font-bold text-balance text-bubble-foreground shadow-bubble',
        // Dots alone are tiny at the normal size
        isLoop && 'text-3xl leading-none',
        className
      )}
    >
      {text.slice(0, typed)}
      {/* The letters still to be typed keep their place, so the bubble has its final size from the start */}
      <span className="invisible">{text.slice(typed)}</span>
      <svg
        viewBox="0 0 5 4"
        shapeRendering="crispEdges"
        className="absolute top-full left-1/2 h-4 w-5 -translate-x-1/2"
      >
        <path d="M0 0h5v1h-5zM1 1h3v1h-3zM2 2h1v1h-1z" className="fill-bubble" />
        <path d="M0 1h1v1h-1zM4 1h1v1h-1zM1 2h1v1h-1zM3 2h1v1h-1zM2 3h1v1h-1z" className="fill-bubble-edge" />
      </svg>
    </div>
  )
}
