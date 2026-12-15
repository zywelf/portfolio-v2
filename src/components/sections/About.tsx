import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { useTranslations } from 'next-intl'
import Section from '../layout/Section'
import AppLink from '../ui/AppLink'
import Card from '../ui/Card'
import SectionTitle from '../ui/SectionTitle'

const CARD_TITLE_CLASS = 'font-heading text-xl font-bold text-foreground'
const SOCIAL_LINK_CLASS = 'text-foreground hover:text-highlight'

// Squares filled out of 5 in the level bar. Example: 4 shows ■■■■ plus one empty square
const MAX_LEVEL = 5
const LANGUAGES = [
  { key: 'italian', level: 5 },
  { key: 'english', level: 4 },
  { key: 'french', level: 2 },
]

export default function About() {
  const t = useTranslations('about')
  return (
    <Section id="about" className="reveal">
      <SectionTitle>{t('title')}</SectionTitle>
      <div className="flex flex-col gap-8 lg:flex-row">
        {/* About me */}
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          {(t.raw('description') as string[]).map((paragraph) => (
            <p key={paragraph} className="text-base leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="flex flex-col gap-5 lg:w-75">
          {/* Languages */}
          <Card>
            <h3 className={CARD_TITLE_CLASS}>{t('languages_title')}</h3>
            {LANGUAGES.map(({ key, level }) => (
              <p key={key} className="flex justify-between gap-2 text-sm">
                <span>{t(`lang_${key}_name`)}</span>
                <span className="text-highlight">
                  <span aria-hidden="true">
                    {'■'.repeat(level)}
                    <span className="text-border">{'■'.repeat(MAX_LEVEL - level)}</span>{' '}
                  </span>
                  {t(`lang_${key}_level`)}
                </span>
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
