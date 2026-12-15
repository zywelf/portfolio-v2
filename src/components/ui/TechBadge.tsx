import React from 'react'
import { cn } from '@/lib/utils'

type TechBadgeProps = {
  name: string
  size?: number
  icon: React.ElementType
}

// Logos drawn in dark colors, hard to see on the dark theme: there we flip them to light.
// Example: the black Next.js logo becomes white. hue-rotate keeps the original tint (AWS stays orange).
const DARK_LOGOS = ['Next.js', 'AWS', 'Expo', 'Express', 'Prisma', 'Django', 'MySQL', 'SQLAlchemy']

export default function TechBadge({ name, size = 16, icon: Icon }: TechBadgeProps) {
  return (
    <span className="inline-flex cursor-default items-center gap-1.5 border-2 border-border bg-muted px-2 py-1 text-xs text-muted-foreground transition-colors duration-300 ease-in-out hover:border-primary hover:text-highlight">
      <span aria-hidden="true" className={cn(DARK_LOGOS.includes(name) && 'dark:hue-rotate-180 dark:invert')}>
        <Icon size={size} />
      </span>
      {name}
    </span>
  )
}
