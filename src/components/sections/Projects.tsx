import { useTranslations } from 'next-intl'
import Section from '../layout/Section'
import SectionTitle from '../ui/SectionTitle'
import Card from '../ui/Card'
import TechBadge from '../ui/TechBadge'
import AppLink from '../ui/AppLink'
import { PROJECTS } from '@/data/projects'

const LINK_CLASS = 'text-sm font-bold text-highlight hover:text-highlight-strong'

export default function Projects() {
  const t = useTranslations('projects')
  return (
    <Section id="projects" className="reveal">
      <SectionTitle>{t('title')}</SectionTitle>
      <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((item) => (
          <Card key={item.title}>
            <h3 className="font-heading text-2xl font-bold text-foreground">{item.title}</h3>
            {/* grow pushes badges and links to the bottom, so they line up across cards in the same row */}
            <p className="grow text-sm leading-relaxed text-muted-foreground">{t(item.description)}</p>
            <div className="flex flex-wrap gap-1.5">
              {item.technologies.map((tech) => (
                <TechBadge key={tech.name} name={tech.name} icon={tech.icon} />
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              <AppLink href={item.githubUrl} className={LINK_CLASS} aria-label={`GitHub - ${item.title}`}>
                GitHub →
              </AppLink>
              {item.links?.map((link) => (
                <AppLink key={link.href} href={link.href} className={LINK_CLASS}>
                  {t(link.label)} {/* ︎ keeps the triangle as plain text, or iPhones show an emoji */}
                  <span aria-hidden="true">{'▶︎'}</span>
                </AppLink>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  )
}
