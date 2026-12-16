'use client'
import { useTheme } from 'next-themes'
import { useTranslations } from 'next-intl'
import { flushSync } from 'react-dom'
import { Moon, Sun } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PIXEL_BUTTON } from '../ui/styles'

export default function ThemeToggle({ className }: { className?: string }) {
  const t = useTranslations('nav')
  const { resolvedTheme, setTheme } = useTheme()

  const switchTheme = () => {
    const newTheme = resolvedTheme === 'dark' ? 'light' : 'dark'

    // Old browsers change the theme without the fade
    if (!document.startViewTransition) {
      setTheme(newTheme)
      return
    }

    // The browser takes a picture before and after this function, and fades from one to the other.
    // flushSync makes React change the theme right away, so it is ready for the second picture
    document.startViewTransition(() => {
      flushSync(() => setTheme(newTheme))
    })
  }

  return (
    <button
      type="button"
      onClick={switchTheme}
      aria-label={t('change_theme')}
      className={cn(PIXEL_BUTTON, className)}
    >
      {/* Both icons are in the page, the theme decides which one is visible */}
      <Sun size={20} aria-hidden="true" className="hidden dark:block" />
      <Moon size={20} aria-hidden="true" className="dark:hidden" />
    </button>
  )
}
