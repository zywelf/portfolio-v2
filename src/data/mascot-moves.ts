import type { MascotMood } from '@/types'

// Color of the braces for each mood, see the --color-mascot-* names in globals.css
export const BRACE_COLORS: Record<MascotMood, string> = {
  idle: 'fill-mascot-idle',
  thinking: 'fill-mascot-thinking',
  happy: 'fill-mascot-happy',
  skeptical: 'fill-mascot-skeptical',
  sad: 'fill-mascot-sad',
  ironic: 'fill-mascot-ironic',
  sleepy: 'fill-mascot-sleepy',
}

// How fast the mascot goes up and down, and its shadow with it
export const FLOAT_SPEED = {
  normal: { mascot: 'motion-safe:animate-float', shadow: 'motion-safe:animate-float-shadow' },
  fast: { mascot: 'motion-safe:animate-float-fast', shadow: 'motion-safe:animate-float-shadow-fast' },
  slow: { mascot: 'motion-safe:animate-float-slow', shadow: 'motion-safe:animate-float-shadow-slow' },
}

// The moods that are not here float at normal speed
export const MOOD_SPEED: Partial<Record<MascotMood, keyof typeof FLOAT_SPEED>> = {
  happy: 'fast',
  sad: 'slow',
  sleepy: 'slow',
}

// What moves in each mood. The keys are the characters of the drawings in mascot.ts, "extra" is for the
// pixels of MASCOT_EXTRAS. --brace is how far a brace goes sideways: negative is left, positive is right
export const MOVES: Record<MascotMood, Partial<Record<string, string>>> = {
  idle: { o: 'motion-safe:animate-look', extra: 'motion-safe:animate-eyes-closed' },
  thinking: { o: 'motion-safe:animate-glance', '}': 'motion-safe:animate-tap' },
  happy: {
    o: 'motion-safe:animate-hop',
    '{': '[--brace:-1px] motion-safe:animate-nudge-fast',
    '}': '[--brace:1px] motion-safe:animate-nudge-fast',
  },
  skeptical: {
    o: 'motion-safe:animate-glance',
    '{': '[--brace:1px] motion-safe:animate-nudge',
    '}': '[--brace:-1px] motion-safe:animate-nudge',
  },
  sad: {
    '{': 'motion-safe:animate-sag',
    '}': 'motion-safe:animate-sag',
    extra: 'motion-safe:animate-tear',
  },
  ironic: {
    '{': 'motion-safe:animate-tap',
    w: 'motion-safe:animate-wink',
    extra: 'motion-safe:animate-before-wink',
  },
  sleepy: {
    '{': 'motion-safe:animate-sag',
    '}': 'motion-safe:animate-sag',
    z: 'motion-safe:animate-snore',
    extra: 'motion-safe:animate-peek',
  },
}
