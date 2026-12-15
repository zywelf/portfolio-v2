import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import Section from '../layout/Section'
import { PIXEL_BUTTON } from '../ui/styles'
import TypingTitle from '../ui/TypingTitle'

export default function Hero() {
  const t = useTranslations('hero')
  const tNav = useTranslations('nav')

  return (
    <Section id="hero" className="grid items-center gap-12 pt-24 pb-28 md:grid-cols-2 lg:gap-4">
      <div className="flex flex-col gap-5">
        <p className="text-base text-highlight-strong">
          &gt; whoami
          <span aria-hidden="true" className="animate-blink text-highlight motion-reduce:animate-none">
            _
          </span>
        </p>
        <TypingTitle label={t('title')} />
        <p className="text-xl font-bold">{t('subtitle')}</p>
        <p className="max-w-lg text-base leading-relaxed text-muted-foreground">{t('description')}</p>
        <div className="mt-2 flex flex-wrap gap-3">
          <Link href="#projects" className={cn(PIXEL_BUTTON, 'bg-primary px-5 text-primary-foreground')}>
            {t('cta')}
          </Link>
          <Link href="#contact" className={cn(PIXEL_BUTTON, 'px-5 text-foreground')}>
            {tNav('contact')}
          </Link>
        </div>
      </div>

      {/* Empty space kept for the mascot and its speech bubble, added later on its own branch */}
      <div aria-hidden="true" className="mx-auto h-104 w-full max-w-80" />
    </Section>
  )
}
