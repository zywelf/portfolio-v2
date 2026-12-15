'use client'
import { useLocale } from 'next-intl'
import { usePathname, useRouter } from '../../../i18n/navigation'
import { setSwitchedLanguage } from '@/lib/language-switch'
import { cn } from '@/lib/utils'
import { PIXEL_BUTTON } from '../ui/styles'
import { rememberTexts } from './LanguageTyping'

export default function LanguageToggle({ className }: { className?: string }) {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  const switchLanguage = () => {
    const newLocale = locale === 'it' ? 'en' : 'it'
    rememberTexts()
    setSwitchedLanguage(newLocale)
    router.replace(pathname, { locale: newLocale, scroll: false })
  }

  return (
    <button type="button" onClick={switchLanguage} className={cn(PIXEL_BUTTON, className)}>
      IT / EN
    </button>
  )
}
