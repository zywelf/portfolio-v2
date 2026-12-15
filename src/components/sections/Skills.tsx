import { useTranslations } from 'next-intl'
import Section from '../layout/Section'
import SectionTitle from '../ui/SectionTitle'
import TechBadge from '../ui/TechBadge'
import { SKILLS } from '@/data/skills'

export default function Skills() {
  const t = useTranslations('about')

  return (
    <Section id="skills" className="reveal">
      <SectionTitle>{t('skills_title')}</SectionTitle>
      <div className="flex flex-col gap-4">
        {SKILLS.map((item) => (
          <div key={item.category} className="flex flex-col gap-2">
            <p className="text-xs text-muted-foreground uppercase tracking-widest">{item.category}</p>
            <div className="flex flex-wrap gap-2">
              {item.skills.map((skill) => (
                <TechBadge key={skill.name} name={skill.name} icon={skill.icon} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
