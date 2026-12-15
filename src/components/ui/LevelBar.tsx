const MAX_LEVEL = 5
const ROW_CLASS = 'flex gap-0.5'

type LevelBarProps = {
  // How many squares out of 5 are filled. Example: 4 fills four squares and leaves one empty
  level: number
}

export default function LevelBar({ level }: LevelBarProps) {
  return (
    <span aria-hidden="true" className="relative shrink-0">
      {/* Empty squares, always visible */}
      <span className={ROW_CLASS}>
        {Array.from({ length: MAX_LEVEL }, (_, i) => (
          <span key={i} className="size-2 bg-border/25 dark:bg-border" />
        ))}
      </span>
      {/* Filled squares on top, uncovered one at a time by the animation */}
      <span className={`${ROW_CLASS} absolute inset-0 animate-level-fill motion-reduce:animate-none`}>
        {Array.from({ length: level }, (_, i) => (
          <span key={i} className="size-2 bg-highlight" />
        ))}
      </span>
    </span>
  )
}
