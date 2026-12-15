'use client'
import { useLayoutEffect } from 'react'
import { useParams } from 'next/navigation'

const DURATION_MS = 900

// Texts of the page in the old language, saved right before the switch. Null = nothing to animate
let oldTexts: Set<string> | null = null

// Every piece of text written in the page. Example: <p>Hi <b>Zywel</b></p> gives "Hi " and "Zywel"
function getTextNodes() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  const nodes: Text[] = []
  while (walker.nextNode()) {
    const node = walker.currentNode as Text
    if (node.data.trim()) nodes.push(node)
  }
  return nodes
}

function isOnScreen(node: Text) {
  const box = node.parentElement?.getBoundingClientRect()
  return !!box && box.height > 0 && box.bottom > 0 && box.top < window.innerHeight
}

/** Call it right before changing language, so we know later which texts are new */
export function rememberTexts() {
  oldTexts = new Set(getTextNodes().map((node) => node.data))
}

// Types the translated texts on the screen, all together, each with its own amber cursor.
// The real text is never touched: we only paint the letters still to be typed as invisible, so the
// page doesn't jump and screen readers get the whole text. Styles: ::highlight() in globals.css
function typeNewTexts(known: Set<string>) {
  const nodes = getTextNodes().filter((node) => !known.has(node.data) && isOnScreen(node))
  const start = performance.now()
  let frame = 0

  const draw = () => {
    const progress = Math.min((performance.now() - start) / DURATION_MS, 1)
    const hidden = new Highlight()
    const cursors = new Highlight()

    for (const node of nodes) {
      const typed = Math.floor(node.length * progress)
      if (typed >= node.length) continue
      const rest = new Range()
      rest.setStart(node, typed)
      rest.setEnd(node, node.length)
      hidden.add(rest)
      const cursor = new Range()
      cursor.setStart(node, typed)
      cursor.setEnd(node, typed + 1)
      cursors.add(cursor)
    }

    CSS.highlights.set('untyped', hidden)
    CSS.highlights.set('typing-cursor', cursors)
    if (progress < 1) frame = requestAnimationFrame(draw)
    else clear()
  }

  const clear = () => {
    cancelAnimationFrame(frame)
    CSS.highlights.delete('untyped')
    CSS.highlights.delete('typing-cursor')
  }

  draw()
  return clear
}

// Plays the typing effect when the language changes, not on the first visit.
// Old browsers and people who asked for less motion just see the new language right away.
// It lives in the root layout, the only part that stays in place when the language changes.
export default function LanguageTyping() {
  const { locale } = useParams()

  // Layout effect = before the browser paints, so the new texts never flash fully written
  useLayoutEffect(() => {
    const known = oldTexts
    oldTexts = null
    if (!known || !('highlights' in CSS)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    return typeNewTexts(known)
  }, [locale])

  return null
}
