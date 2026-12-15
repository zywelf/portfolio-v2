'use client'
import { useLocale } from 'next-intl'
import { usePathname, useRouter } from '../../../i18n/navigation'
import { cn } from '@/lib/utils'
import { PIXEL_BUTTON } from '../ui/styles'

export default function LanguageToggle({ className }: { className?: string }) {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  const switchLanguage = () => {
    router.replace(pathname, { locale: locale === 'it' ? 'en' : 'it', scroll: false })
  }

  return (
    <button type="button" onClick={switchLanguage} className={cn(PIXEL_BUTTON, className)}>
      IT / EN
    </button>
  )
}
