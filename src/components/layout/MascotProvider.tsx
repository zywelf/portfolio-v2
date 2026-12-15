'use client'
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { getSwitchedLanguage, setSwitchedLanguage } from '@/lib/language-switch'
import type { MascotHoliday, MascotMood } from '@/types'
import { LETTER_MS } from '../ui/SpeechBubble'

// How long the bubble stays after the last letter, to have time to read it
const READING_MS = 3000
// The mascot falls asleep after one minute without mouse, scroll, taps or keys
const SLEEP_MS = 60_000
// A fun fact comes out at a random moment between 2 and 5 minutes. If the mascot is busy, it tries again later
const FACT_MIN_MS = 2 * 60_000
const FACT_MAX_MS = 5 * 60_000
const FACT_RETRY_MS = 10_000

// Holiday wishes come out on their own, once per visit, after the pixel curtain is gone
const WISH_DELAY_MS = 1500
const WISH_STORAGE_KEY = 'mascot-wish'

const ACTIVITY_EVENTS = ['pointermove', 'pointerdown', 'keydown', 'scroll'] as const

// The moods that a component can ask for, each with its own sentence
type Reaction = 'thinking' | 'happy' | 'skeptical' | 'sad'

type MascotState = {
  mood: MascotMood
  // What the bubble says. Null = no bubble
  text: string | null
}

type MascotContextValue = MascotState & {
  /** Holiday of today, null on normal days */
  holiday: MascotHoliday | null
  /** Says something with the calm face. Ignored while the mascot is busy with something else */
  greet: (text: string) => void
  /** Shows a reaction. Example: react('happy') when a message has been sent */
  react: (reaction: Reaction) => void
}

const RESTING: MascotState = { mood: 'idle', text: null }

const MascotContext = createContext<MascotContextValue | null>(null)

export function useMascot() {
  const mascot = useContext(MascotContext)
  if (!mascot) throw new Error('useMascot must be used inside MascotProvider')
  return mascot
}

// Fun facts still to be told, like a shuffled deck of cards: when it is empty we shuffle again.
// It holds positions and not sentences, so it keeps working when the language changes.
let deck: number[] = []

function drawCard(total: number) {
  if (deck.length === 0) {
    deck = Array.from({ length: total }, (_, index) => index)
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[deck[i], deck[j]] = [deck[j], deck[i]]
    }
  }
  return deck.pop() ?? 0
}

// True when the visitor can see at least one mascot
function isMascotOnScreen() {
  if (document.hidden) return false
  return [...document.querySelectorAll('[data-mascot]')].some((mascot) => {
    const box = mascot.getBoundingClientRect()
    return box.bottom > 0 && box.top < window.innerHeight
  })
}

type MascotProviderProps = {
  holiday: MascotHoliday | null
  children: React.ReactNode
}

// Decides the mood of the mascot and what it says. Every Mascot in the page shows the same state
export default function MascotProvider({ holiday, children }: MascotProviderProps) {
  const pathname = usePathname()
  const t = useTranslations('mascot')
  const locale = useLocale()
  const [state, setState] = useState<MascotState>(RESTING)
  // Same value as the state, for the timers: they need to know the mood of that exact moment
  const current = useRef<MascotState>(RESTING)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  // Shows a state. With "next", it moves on to that one when the text has been read
  const show = useCallback((newState: MascotState, next?: MascotState) => {
    clearTimeout(timer.current)
    current.current = newState
    setState(newState)
    if (next) {
      const duration = (newState.text?.length ?? 0) * LETTER_MS + READING_MS
      timer.current = setTimeout(() => {
        current.current = next
        setState(next)
      }, duration)
    }
  }, [])

  useEffect(() => () => clearTimeout(timer.current), [])

  const greet = useCallback(
    (text: string) => {
      if (current.current.mood === 'idle' && !current.current.text) show({ mood: 'idle', text }, RESTING)
    },
    [show]
  )

  const react = useCallback(
    (reaction: Reaction) => {
      // Thinking lasts until the answer arrives, so nothing comes after it on its own
      if (reaction === 'thinking') show({ mood: 'thinking', text: '...' })
      else show({ mood: reaction, text: t(`mood.${reaction}`) }, RESTING)
    },
    [show, t]
  )

  // Language just changed: wink and make a joke about it
  useEffect(() => {
    if (getSwitchedLanguage() !== locale) return
    const start = setTimeout(() => {
      setSwitchedLanguage(null)
      if (isMascotOnScreen()) show({ mood: 'ironic', text: t('languageChanged') }, RESTING)
    })
    return () => clearTimeout(start)
  }, [locale, show, t])

  // Holiday wishes. They depend on the page because the demo page has no mascot: there they wait for the home
  useEffect(() => {
    if (!holiday) return
    const start = setTimeout(() => {
      const { mood, text } = current.current
      if (mood !== 'idle' || text || !isMascotOnScreen()) return
      try {
        if (sessionStorage.getItem(WISH_STORAGE_KEY)) return
        sessionStorage.setItem(WISH_STORAGE_KEY, holiday)
      } catch {
        // Storage can be blocked by the browser: the wishes then come out on every page load
      }
      show({ mood: 'idle', text: t(`holiday.${holiday}`) }, RESTING)
    }, WISH_DELAY_MS)
    return () => clearTimeout(start)
  }, [holiday, pathname, show, t])

  // Sleep, and wake up as soon as the visitor does something
  useEffect(() => {
    let sleepTimer: ReturnType<typeof setTimeout>
    const waitForSleep = () => {
      clearTimeout(sleepTimer)
      sleepTimer = setTimeout(() => {
        const { mood, text } = current.current
        if (mood === 'idle' && !text) {
          show({ mood: 'sleepy', text: t('mood.sleepy') }, { mood: 'sleepy', text: null })
        } else waitForSleep()
      }, SLEEP_MS)
    }
    const onActivity = () => {
      if (current.current.mood === 'sleepy') show(RESTING)
      waitForSleep()
    }

    waitForSleep()
    ACTIVITY_EVENTS.forEach((event) => window.addEventListener(event, onActivity, { passive: true }))
    return () => {
      clearTimeout(sleepTimer)
      ACTIVITY_EVENTS.forEach((event) => window.removeEventListener(event, onActivity))
    }
  }, [show, t])

  // Fun facts, only while the mascot is calm and somebody can see it
  useEffect(() => {
    const facts = t.raw('funFacts') as string[]
    let factTimer: ReturnType<typeof setTimeout>
    const waitForFact = (delay: number) => {
      factTimer = setTimeout(() => {
        const { mood, text } = current.current
        if (mood !== 'idle' || text || !isMascotOnScreen()) return waitForFact(FACT_RETRY_MS)
        show({ mood: 'ironic', text: facts[drawCard(facts.length)] }, RESTING)
        waitForFact(randomFactDelay())
      }, delay)
    }
    const randomFactDelay = () => FACT_MIN_MS + Math.random() * (FACT_MAX_MS - FACT_MIN_MS)

    waitForFact(randomFactDelay())
    return () => clearTimeout(factTimer)
  }, [show, t])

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
