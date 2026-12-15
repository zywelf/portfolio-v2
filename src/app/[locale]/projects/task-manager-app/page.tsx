import type { Metadata } from 'next'
import { Archivo } from 'next/font/google'
import { getTranslations } from 'next-intl/server'
import { FiArrowLeft } from 'react-icons/fi'
import AppLink from '@/components/ui/AppLink'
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
      className={`${archivo.variable} relative flex min-h-screen flex-wrap items-center justify-center gap-18 bg-background px-8 pb-14 pt-22 text-foreground`}
    >
      {/* Plain <a> so the address is always /it#projects, see the note in Navbar */}
      <a
        href={`/${locale}#projects`}
        className="absolute left-6 top-6 flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-teal-light"
      >
        <FiArrowLeft size={16} aria-hidden="true" />
        {t('back')}
      </a>

      <section className="flex max-w-110 flex-1 basis-80 flex-col gap-5">
        <span className="text-xs font-semibold uppercase tracking-widest text-teal-light">{t('kicker')}</span>
        <h1 className="text-5xl font-extrabold leading-none tracking-tight sm:text-6xl">Task Manager</h1>
        <p className="text-lg leading-normal text-muted-foreground text-pretty">{t('intro')}</p>
        <div className="flex flex-wrap gap-2">
          {project?.technologies.map((tech) => (
            <TechBadge key={tech.name} name={tech.name} icon={tech.icon} />
          ))}
        </div>
        <div className="mt-2 flex flex-col gap-2 rounded-2xl border border-border bg-card px-5 py-4.5">
          <span className="text-base font-extrabold">{t('try_title')}</span>
          <span className="text-base leading-normal text-muted-foreground">{t('try_body')}</span>
        </div>
        {project && (
          <AppLink
            href={project.githubUrl}
            className="text-base font-semibold text-teal-light hover:text-teal"
          >
            {t('code')}
          </AppLink>
        )}
      </section>

      <div className="flex-none rounded-4xl ring-1 ring-border shadow-2xl shadow-teal-light/10">
        <TaskAppDemo />
      </div>
    </main>
  )
}
