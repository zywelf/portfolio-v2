import Section from '../layout/Section'
import Card from '../ui/Card'
import SectionTitle from '../ui/SectionTitle'
import { GAME_SLIDE } from '../ui/styles'
import { useTranslations } from 'next-intl'

export default function HobbiesSkeleton() {
  const t = useTranslations('hobbies')

  return (
    <Section id="hobbies" className="reveal">
      <SectionTitle>
        {t('title')} <span className="text-2xl text-muted-foreground">/ {t('games')}</span>
      </SectionTitle>
      {/* Same widths as the real covers, so nothing moves when they arrive */}
      <div className="-mx-2.5 -my-2 flex overflow-hidden">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className={GAME_SLIDE}>
            <Card className="gap-0 p-0">
              <div className="aspect-3/4 animate-pulse bg-muted motion-reduce:animate-none" />
              <div className="p-2.5">
                <div className="h-5 w-2/3 animate-pulse bg-muted motion-reduce:animate-none" />
              </div>
            </Card>
          </div>
        ))}
      </div>
    </Section>
  )
}
