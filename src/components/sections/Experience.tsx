import Section from '../layout/Section'
import { useTranslations } from 'next-intl'
import TechBadge from '../ui/TechBadge'
import Card from '../ui/Card'
import SectionTitle from '../ui/SectionTitle'
import { EXPERIENCES } from '@/data/experience'

export default function Experience() {
  const t = useTranslations('experience')

  return (
    <Section id="experience" className="reveal">
      <SectionTitle>{t('title')}</SectionTitle>
      {/* The dashed line on the left links the jobs together, like a timeline */}
      <div className="flex flex-col gap-7 border-l-4 border-dashed border-border pl-4 md:pl-7">
        {EXPERIENCES.map((job) => (
          <Card key={`job-${job.company}`} className="gap-3.5 md:p-6">
            {/* Role, company and period */}
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h3 className="font-heading text-2xl font-bold text-foreground">
                {job.role} <span className="whitespace-nowrap text-highlight">@ {job.company}</span>
              </h3>
              <span className="border-2 border-border bg-muted px-2 py-1 text-xs whitespace-nowrap text-highlight-strong">
                {job.duration}
              </span>
            </div>

            {/* Bullet points */}
            <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
              {(t.raw(job.description) as string[]).map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2">
              {job.technologies.map((item) => (
                <TechBadge key={item.name} icon={item.icon} name={item.name} />
              ))}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  )
}
