import { useTranslations } from 'next-intl'
import Section from '../layout/Section'
import SectionTitle from '../ui/SectionTitle'

type HobbiesLayoutProps = {
  children: React.ReactNode
}

// Shared by the games and by the skeleton shown while they load
export default function HobbiesLayout({ children }: HobbiesLayoutProps) {
  const t = useTranslations('hobbies')

  return (
    <Section id="hobbies" className="reveal">
      <SectionTitle>
        {t('title')} <span className="text-2xl text-muted-foreground">/ {t('games')}</span>
      </SectionTitle>
      {children}
    </Section>
  )
}
