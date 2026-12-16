import { useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { isMascotOnScreen } from '@/lib/mascot'
import { RESTING, type ShowMascot } from './useMascotState'

// A fun fact comes out at a random moment between 2 and 5 minutes
const MIN_MS = 2 * 60_000
const MAX_MS = 5 * 60_000
// If the mascot is busy, it tries again after 10 seconds
const RETRY_MS = 10_000

// Positions of the facts still to be told, so none comes out twice before all the others.
// It holds positions and not sentences, so it keeps working when the language changes
let factsLeft: number[] = []

function pickFact(facts: string[]) {
  if (factsLeft.length === 0) {
    factsLeft = facts.map((_, index) => index)
  }
  const randomIndex = Math.floor(Math.random() * factsLeft.length)
  const position = factsLeft[randomIndex]
  // Takes it out of the list, so it can't be picked again
  factsLeft.splice(randomIndex, 1)
  return facts[position]
}

// Tells a fun fact now and then, only while the mascot is calm and somebody can see it
export function useFunFacts(show: ShowMascot, isFree: () => boolean) {
  const t = useTranslations('mascot')

  useEffect(() => {
    const facts: string[] = t.raw('funFacts')
    let timer: ReturnType<typeof setTimeout>

    const startTimer = () => {
      const delay = MIN_MS + Math.random() * (MAX_MS - MIN_MS)
      timer = setTimeout(tellFact, delay)
    }

    const tellFact = () => {
      if (isFree() && isMascotOnScreen()) {
        show({ mood: 'ironic', text: pickFact(facts) }, RESTING)
        startTimer()
      } else {
        timer = setTimeout(tellFact, RETRY_MS)
      }
    }

    startTimer()
    return () => clearTimeout(timer)
  }, [show, isFree, t])
}
