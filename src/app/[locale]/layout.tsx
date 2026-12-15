import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { Metadata } from 'next'
import { connection } from 'next/server'
import { HtmlLangSync } from '@/components/layout/HtmlLangSync'
import MascotProvider from '@/components/layout/MascotProvider'
import { getHoliday } from '@/lib/holidays'
import { SITE_URL } from '@/lib/site'

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params

  const isIT = locale === 'it'
  // Shown by Google and in the preview of shared links
  const description = isIT
    ? 'Full Stack Developer con React, Next.js e Django, ora al lavoro su applicazioni AI: ricerca semantica e RAG.'
    : 'Full Stack Developer working with React, Next.js and Django, now building AI applications: semantic search and RAG.'

  return {
    metadataBase: new URL(SITE_URL),
    title: 'Zywel Fankam | Full Stack Developer',
    description,
    keywords: [
      'Full Stack Developer',
      'AI Engineering',
      'RAG',
      'React',
      'Next.js',
      'TypeScript',
      'Django',
      'Python',
      'Portfolio',
    ],
    authors: [{ name: 'Zywel Fankam' }],
    openGraph: {
      title: 'Zywel Fankam | Full Stack Developer',
      description,
      url: `/${locale}`,
      siteName: 'Zywel Fankam Portfolio',
      locale: locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Zywel Fankam | Full Stack Developer',
      description,
    },
  }
}

export default async function LocaleLayout({ children, params }: Props) {
  // The page must be made when somebody visits it, not once at build time, or the holiday would be stuck
  await connection()
  const holiday = getHoliday(new Date())
  const messages = await getMessages()
  const { locale } = await params

  return (
    <NextIntlClientProvider messages={messages}>
      <HtmlLangSync locale={locale} />
      <MascotProvider holiday={holiday}>{children}</MascotProvider>
    </NextIntlClientProvider>
  )
}
