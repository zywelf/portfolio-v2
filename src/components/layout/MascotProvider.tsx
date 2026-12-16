'use client'
import { createContext, useCallback, useContext, useMemo } from 'react'
import { useTranslations } from 'next-intl'
import { useFunFacts } from '@/hooks/useFunFacts'
import { useHolidayWish } from '@/hooks/useHolidayWish'
import { useLanguageJoke } from '@/hooks/useLanguageJoke'
import { useMascotSleep } from '@/hooks/useMascotSleep'
import { RESTING, useMascotState, type MascotState } from '@/hooks/useMascotState'
import type { MascotHoliday } from '@/types'

// The moods that a component can ask for, each with its own sentence
type Reaction = 'thinking' | 'happy' | 'skeptical' | 'sad'

type MascotContextValue = MascotState & {
  // Holiday of today, null on normal days
  holiday: MascotHoliday | null
  // Says something with the calm face. Ignored while the mascot is busy with something else
  greet: (text: string) => void
  // Shows a reaction. Example: react('happy') when a message has been sent
  react: (reaction: Reaction) => void
}

const MascotContext = createContext<MascotContextValue | null>(null)

export function useMascot() {
  const mascot = useContext(MascotContext)
  if (!mascot) throw new Error('useMascot must be used inside MascotProvider')
  return mascot
}

type MascotProviderProps = {
  holiday: MascotHoliday | null
  children: React.ReactNode
}

// Shares the mood of the mascot with the whole page. What it does on its own is in the hooks
export default function MascotProvider({ holiday, children }: MascotProviderProps) {
  const t = useTranslations('mascot')
  const { state, show, isFree, isSleeping } = useMascotState()

  useLanguageJoke(show)
  useHolidayWish(show, isFree, holiday)
  useMascotSleep(show, isFree, isSleeping)
  useFunFacts(show, isFree)

  const greet = useCallback(
    (text: string) => {
      if (isFree()) {
        show({ mood: 'idle', text }, RESTING)
      }
    },
    [show, isFree]
  )

  const react = useCallback(
    (reaction: Reaction) => {
      if (reaction === 'thinking') {
        // It lasts until the answer arrives, so nothing comes after it on its own
        show({ mood: 'thinking', text: '...' })
      } else {
        show({ mood: reaction, text: t(`mood.${reaction}`) }, RESTING)
      }
    },
    [show, t]
  )

  const value = useMemo(() => ({ ...state, holiday, greet, react }), [state, holiday, greet, react])
  // Dots and "Zzz" mean nothing when read out loud
  const isSpoken = state.mood !== 'thinking' && state.mood !== 'sleepy'

  return (
    <MascotContext value={value}>
      {children}
      {/* For screen readers. Always in the page, also when empty: they only announce texts that change */}
      <p aria-live="polite" className="sr-only">
        {isSpoken && state.text}
      </p>
    </MascotContext>
  )
}
