import { useCallback, useEffect, useRef, useState } from 'react'
import { LETTER_MS } from '@/components/ui/SpeechBubble'
import type { MascotMood } from '@/types'

// How long the bubble stays after the last letter, to have time to read it
const READING_MS = 3000

export type MascotState = {
  mood: MascotMood
  // What the bubble says. Null = no bubble
  text: string | null
}

export type ShowMascot = (newState: MascotState, nextState?: MascotState) => void

export const RESTING: MascotState = { mood: 'idle', text: null }

// Keeps the mood of the mascot and what it says
export function useMascotState() {
  const [state, setState] = useState<MascotState>(RESTING)
  // Copy of the state for the timers: they need to know the mood of that exact moment
  const current = useRef<MascotState>(RESTING)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  // Shows a state. With nextState, it moves on to that one when the text has been read
  const show: ShowMascot = useCallback((newState, nextState) => {
    const changeState = (value: MascotState) => {
      current.current = value
      setState(value)
    }

    clearTimeout(timer.current)
    changeState(newState)

    if (nextState) {
      const textLength = newState.text?.length ?? 0
      timer.current = setTimeout(() => changeState(nextState), textLength * LETTER_MS + READING_MS)
    }
  }, [])

  // True when the mascot is calm and is not saying anything
  const isFree = useCallback(() => {
    return current.current.mood === 'idle' && !current.current.text
  }, [])

  const isSleeping = useCallback(() => current.current.mood === 'sleepy', [])

  useEffect(() => {
    return () => clearTimeout(timer.current)
  }, [])

  return { state, show, isFree, isSleeping }
}
