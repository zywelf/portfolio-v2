import { cn } from '@/lib/utils'

type SectionProps = {
  children: React.ReactNode
  id: string
  className?: string
}

export default function Section({ children, id, className }: SectionProps) {
  return (
    // scroll-mt keeps the title visible below the sticky bar, which is taller on tablets (two rows)
    <section
      id={id}
      className={cn('scroll-mt-20 md:scroll-mt-32 lg:scroll-mt-20 px-6 py-24 max-w-6xl mx-auto', className)}
    >
      {children}
    </section>
  )
}
