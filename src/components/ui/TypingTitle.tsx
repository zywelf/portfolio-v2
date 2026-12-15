'use client'
import { TypeAnimation } from 'react-type-animation'

type TypingTitleProps = {
  // Fixed title for screen readers, so they don't hear the words being typed letter by letter
  label: string
}

export default function TypingTitle({ label }: TypingTitleProps) {
  return (
    <h1
      aria-label={label}
      className="font-heading text-5xl leading-none font-bold tracking-tight whitespace-nowrap text-foreground md:text-6xl lg:text-7xl"
    >
      {/* Only the first word changes, "Developer" stays still on the line below */}
      <span aria-hidden="true" className="block">
        <TypeAnimation
          sequence={['Full Stack', 2000, 'Frontend', 2000, 'Backend', 2000]}
          repeat={Infinity}
          speed={50}
          cursor={false}
        />
        <span className="ml-1 animate-blink text-highlight motion-reduce:animate-none">▌</span>
      </span>
      <span aria-hidden="true" className="block text-highlight">
        Developer
      </span>
    </h1>
  )
}
