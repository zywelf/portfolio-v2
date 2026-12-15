import type { Metadata } from 'next'
import { Archivo } from 'next/font/google'
import { getTranslations } from 'next-intl/server'
import AppLink from '@/components/ui/AppLink'
import Card from '@/components/ui/Card'
import TaskAppDemo from '@/components/demos/task-manager/TaskAppDemo'
import TechBadge from '@/components/ui/TechBadge'
import { PROJECTS } from '@/data/projects'

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '600', '800'],
  variable: '--font-archivo',
})

// Same entry as the project card on the home page, which links to this demo
const project = PROJECTS.find((p) => p.links?.some((link) => link.href === '/projects/task-manager-app'))

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'task_manager_demo' })
  return {
    title: 'Task Manager | Zywel Fankam',
    description: t('intro'),
    alternates: {
      languages: {
        it: '/it/projects/task-manager-app',
        en: '/en/projects/task-manager-app',
      },
    },
  }
}

export default async function TaskManagerDemoPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'task_manager_demo' })

  return (
    <main
      className={`${archivo.variable} relative flex min-h-screen flex-wrap items-center justify-center gap-18 bg-background px-6 pt-24 pb-16 text-foreground`}
    >
      {/* Plain <a> so the address is always /it#projects, see the note in Navbar */}
      <a
        href={`/${locale}#projects`}
        className="absolute top-6 left-6 text-sm font-bold text-muted-foreground hover:text-highlight"
      >
        <span aria-hidden="true">←</span> {t('back')}
      </a>

      <section className="flex max-w-115 flex-1 basis-80 animate-rise flex-col gap-5 motion-reduce:animate-none">
        <span className="text-xs font-bold tracking-widest text-highlight-strong uppercase">
          {t('kicker')}
        </span>
        <h1 className="font-heading text-5xl leading-none font-bold sm:text-6xl">
          Task <span className="text-highlight">Manager</span>
        </h1>
        <p className="leading-relaxed text-pretty text-muted-foreground">{t('intro')}</p>
        <div className="flex flex-wrap gap-2">
          {project?.technologies.map((tech) => (
            <TechBadge key={tech.name} name={tech.name} icon={tech.icon} />
          ))}
        </div>
        <Card className="gap-2">
          <h2 className="font-heading text-xl font-bold">{t('try_title')}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{t('try_body')}</p>
        </Card>
        {project && (
          <AppLink
            href={project.githubUrl}
            className="self-start text-sm font-bold text-highlight hover:text-highlight-strong"
          >
            {t('code')}
          </AppLink>
        )}
      </section>

      <TaskAppDemo />
    </main>
  )
}
