'use client'
import { useTranslations } from 'next-intl'
import { MASCOT_OUTFITS } from '@/data/mascot-holidays'
import { cn } from '@/lib/utils'
import { useMascot } from '../layout/MascotProvider'
import MascotDrawing from './MascotDrawing'
import { FallingPixels } from './MascotParts'
import SpeechBubble from './SpeechBubble'

type MascotProps = {
  // Where the mascot is: each place has its own greeting
  place: 'hero' | 'contact'
  // Sets the width, the height follows. Use multiples of 32px (size of the drawing) to keep pixels sharp
  className?: string
}

// The site mascot: a face between two braces, floating over its shadow.
// It says hello when the mouse goes over it, when it is tapped, or when it is reached with the Tab key
export default function Mascot({ place, className }: MascotProps) {
  const t = useTranslations('mascot')
  const { mood, text, holiday, greet } = useMascot()
  const falling = holiday && MASCOT_OUTFITS[holiday].falling

  const handleGreeting = () => {
    // On holidays the first mascot gives its wishes instead of the usual greeting
    if (holiday && place === 'hero') {
      greet(t(`holiday.${holiday}`))
    } else {
      greet(t(`greeting.${place}`))
    }
  }

  return (
    <div className={cn('relative', className)}>
      {text && (
        <SpeechBubble
          // A new sentence starts from its first letter
          key={text}
          text={text}
          isLoop={mood === 'thinking'}
          // Higher up on holidays, to leave room for hats
          className={cn('absolute bottom-full left-1/2 -translate-x-1/2', holiday ? 'mb-4' : '-mb-3')}
        />
      )}
      {falling && <FallingPixels pixels={falling} />}
      <button
        data-mascot
        type="button"
        aria-label={t('label')}
        onMouseEnter={handleGreeting}
        onFocus={handleGreeting}
        onClick={handleGreeting}
        className="relative flex w-full cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
      >
        <MascotDrawing mood={mood} holiday={holiday} />
      </button>
    </div>
  )
}
