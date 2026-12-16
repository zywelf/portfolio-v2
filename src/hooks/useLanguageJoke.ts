import { useEffect } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { getSwitchedLanguage, setSwitchedLanguage } from '@/lib/language-switch'
import { isMascotOnScreen } from '@/lib/mascot'
import { RESTING, type ShowMascot } from './useMascotState'

// The language just changed: the mascot winks and makes a joke about it
export function useLanguageJoke(show: ShowMascot) {
  const t = useTranslations('mascot')
  const locale = useLocale()

  useEffect(() => {
    if (getSwitchedLanguage() !== locale) return

    const timer = setTimeout(() => {
      setSwitchedLanguage(null)
      if (isMascotOnScreen()) {
        show({ mood: 'ironic', text: t('languageChanged') }, RESTING)
      }
    })

    return () => clearTimeout(timer)
  }, [show, locale, t])
}
