import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// Our own shadow names (from globals.css) must be listed here, or they get mistaken for shadow colors.
// Example: without this, "shadow-pixel shadow-primary" would lose "shadow-pixel".
const twMerge = extendTailwindMerge({
  extend: { theme: { shadow: ['pixel', 'pixel-hover'] } },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function isOnScreen(element: Element) {
  const box = element.getBoundingClientRect()
  return box.height > 0 && box.bottom > 0 && box.top < window.innerHeight
}
