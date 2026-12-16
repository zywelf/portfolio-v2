import { useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { RESTING, type ShowMascot } from './useMascotState'

// The mascot falls asleep after one minute without mouse, scroll, taps or keys
const SLEEP_MS = 60_000
const ACTIVITY_EVENTS = ['pointermove', 'pointerdown', 'keydown', 'scroll']

// Puts the mascot to sleep, and wakes it up as soon as the visitor does something
export function useMascotSleep(show: ShowMascot, isFree: () => boolean, isSleeping: () => boolean) {
  const t = useTranslations('mascot')

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>

    const startTimer = () => {
      clearTimeout(timer)
      timer = setTimeout(fallAsleep, SLEEP_MS)
    }

    const fallAsleep = () => {
      if (isFree()) {
        show({ mood: 'sleepy', text: t('mood.sleepy') }, { mood: 'sleepy', text: null })
      } else {
        startTimer()
      }
    }

    const handleActivity = () => {
      if (isSleeping()) {
        show(RESTING)
      }
      startTimer()
    }

    startTimer()
    ACTIVITY_EVENTS.forEach((event) => window.addEventListener(event, handleActivity, { passive: true }))

    return () => {
      clearTimeout(timer)
      ACTIVITY_EVENTS.forEach((event) => window.removeEventListener(event, handleActivity))
    }
  }, [show, isFree, isSleeping, t])
}
