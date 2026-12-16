import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { isMascotOnScreen } from '@/lib/mascot'
import type { MascotHoliday } from '@/types'
import { RESTING, type ShowMascot } from './useMascotState'

// Waits for the pixel curtain to be gone
const DELAY_MS = 1500
const STORAGE_KEY = 'mascot-wish'

// Gives the wishes of the day on its own, once per visit
export function useHolidayWish(show: ShowMascot, isFree: () => boolean, holiday: MascotHoliday | null) {
  const t = useTranslations('mascot')
  // The demo page has no mascot: with the pathname, the wishes try again when the visitor goes to the home
  const pathname = usePathname()

  useEffect(() => {
    if (!holiday) return

    const timer = setTimeout(() => {
      if (!isFree() || !isMascotOnScreen()) return

      try {
        if (sessionStorage.getItem(STORAGE_KEY)) return
        sessionStorage.setItem(STORAGE_KEY, holiday)
      } catch {
        // The browser can block the storage: the wishes then come out on every page load
      }
      show({ mood: 'idle', text: t(`holiday.${holiday}`) }, RESTING)
    }, DELAY_MS)

    return () => clearTimeout(timer)
  }, [show, isFree, holiday, pathname, t])
}
