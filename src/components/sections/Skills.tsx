import { useTranslations } from 'next-intl'
import Section from '../layout/Section'
import Card from '../ui/Card'
import SectionTitle from '../ui/SectionTitle'
import TechList from '../ui/TechList'
import { SKILLS } from '@/data/skills'

export default function Skills() {
  const t = useTranslations('about')

  return (
    <Section id="skills" className="reveal">
      <SectionTitle>{t('skills_title')}</SectionTitle>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((item) => (
          <Card key={item.category}>
            <h3 className="text-base font-bold text-highlight-strong">{item.category}</h3>
            <TechList technologies={item.skills} />
          </Card>
        ))}
      </div>
    </Section>
  )
}
