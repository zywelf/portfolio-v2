import { cn } from '@/lib/utils'

type CardProps = {
  className?: string
  children: React.ReactNode
}

// Pixel box with a hard shadow: on hover it lifts and the shadow turns amber
export default function Card({ className, children }: CardProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3 border-2 border-border bg-card p-5 text-card-foreground shadow-pixel transition-[translate,box-shadow] duration-150 hover:-translate-0.75 hover:shadow-pixel-hover hover:shadow-primary motion-reduce:transition-none',
        className
      )}
    >
      {children}
    </div>
  )
}
