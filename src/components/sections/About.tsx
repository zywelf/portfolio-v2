import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { useTranslations } from 'next-intl'
import Section from '../layout/Section'
import AppLink from '../ui/AppLink'
import Card from '../ui/Card'
import LevelBar from '../ui/LevelBar'
import SectionTitle from '../ui/SectionTitle'

const CARD_TITLE_CLASS = 'font-heading text-2xl text-foreground'
const SOCIAL_LINK_CLASS = 'text-foreground hover:text-highlight'

// level = squares filled out of 5 in the bar
const LANGUAGES = [
  { key: 'italian', level: 5 },
  { key: 'english', level: 4 },
  { key: 'french', level: 2 },
]

export default function About() {
  const t = useTranslations('about')
  // t.raw gives the list as it is, t() can only give one text
  const paragraphs: string[] = t.raw('description')

  return (
    <Section id="about" className="reveal">
      <SectionTitle>{t('title')}</SectionTitle>
      <div className="flex flex-col gap-8 lg:flex-row">
        {/* About me */}
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-base leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Phone: one under the other. Tablet: side by side. Desktop: column on the right */}
        <div className="grid gap-5 md:grid-cols-2 lg:w-75 lg:grid-cols-1 lg:content-start">
          {/* Languages */}
          <Card>
            <h3 className={CARD_TITLE_CLASS}>{t('languages_title')}</h3>
            {LANGUAGES.map(({ key, level }) => (
              <p key={key} className="flex items-center gap-3 text-sm">
                {/* Fixed width, so the levels line up in a column */}
                <span className="w-20">{t(`lang_${key}_name`)}</span>
                <span className="flex-1 text-highlight">{t(`lang_${key}_level`)}</span>
                <LevelBar level={level} />
              </p>
            ))}
          </Card>

          {/* Location, availability and social links */}
          <Card>
            <h3 className={CARD_TITLE_CLASS}>{t('contact_title')}</h3>
            <p className="text-sm">{t('location')}</p>
            <p className="text-sm text-highlight-strong">{t('availability')}</p>
            <div className="mt-1 flex items-center gap-4">
              <AppLink href="https://github.com/zywelf" aria-label="GitHub" className={SOCIAL_LINK_CLASS}>
                <FaGithub size={24} aria-hidden="true" />
              </AppLink>
              <AppLink
                href="https://linkedin.com/in/zywel-fankam"
                aria-label="LinkedIn"
                className={SOCIAL_LINK_CLASS}
              >
                <FaLinkedin size={24} aria-hidden="true" />
              </AppLink>
            </div>
          </Card>
        </div>
      </div>
    </Section>
  )
}
