import { cn } from '@/lib/utils'
import type { Technology } from '@/types'
import TechBadge from './TechBadge'

type TechListProps = {
  technologies: Technology[]
  className?: string
}

export default function TechList({ technologies, className }: TechListProps) {
  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      {technologies.map((item) => (
        <TechBadge key={item.name} name={item.name} icon={item.icon} />
      ))}
    </div>
  )
}
