import { cn } from '@/lib/utils'

const SIZES = {
  h2: 'text-4xl md:text-5xl mb-8',
  h3: 'text-3xl mb-6',
}

type SectionTitleProps = {
  children: React.ReactNode
  as?: keyof typeof SIZES
  className?: string
}

export default function SectionTitle({ children, as: Tag = 'h2', className }: SectionTitleProps) {
  return (
    <Tag className={cn('font-heading text-foreground', SIZES[Tag], className)}>
      {Tag === 'h2' && (
        <span aria-hidden="true" className="text-highlight">
          #{' '}
        </span>
      )}
      {children}
    </Tag>
  )
}
