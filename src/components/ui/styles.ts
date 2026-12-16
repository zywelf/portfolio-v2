// Shared look for site buttons: thick border, and a hard shadow that appears when the button lifts.
// Example: hover moves it up a little, pressing it pushes it back down.
export const PIXEL_BUTTON =
  'inline-flex min-h-11 cursor-pointer items-center justify-center border-2 border-border text-sm font-bold transition-[translate,box-shadow] duration-100 hover:-translate-0.5 hover:shadow-pixel hover:shadow-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground active:translate-0.5 active:shadow-none motion-reduce:transition-none'

// Width of one game in the Hobbies carousel: 2 per view on phones, 3 on tablets, 5 on desktop.
// The padding leaves room for the card shadow, which the carousel would otherwise cut off.
export const GAME_SLIDE = 'shrink-0 basis-1/2 px-2.5 py-2 sm:basis-1/3 lg:basis-1/5'

// The invisible \uFE0E keeps the triangle as plain text, or iPhones show an emoji
export const PLAY_ICON = '▶\uFE0E'
