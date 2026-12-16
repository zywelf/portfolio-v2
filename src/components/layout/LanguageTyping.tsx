'use client'
import { useLayoutEffect } from 'react'
import { useParams } from 'next/navigation'
import { isOnScreen } from '@/lib/utils'

const DURATION_MS = 900

// Texts of the page in the old language, saved right before the switch. Null = nothing to animate
let oldTexts: string[] | null = null

// Every piece of text written in the page. Example: <p>Hi <b>Zywel</b></p> gives "Hi " and "Zywel"
function getTextNodes() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  const nodes: Text[] = []
  while (walker.nextNode()) {
    const node = walker.currentNode as Text
    const isEmpty = node.data.trim() === ''
    if (!isEmpty) {
      nodes.push(node)
    }
  }
  return nodes
}

// Call it right before changing language, so we know later which texts are new
export function rememberTexts() {
  oldTexts = getTextNodes().map((node) => node.data)
}

// A piece of a text, from one letter to another. Example: from 0 to 2 in "Hello" is "He"
function createRange(node: Text, start: number, end: number) {
  const range = new Range()
  range.setStart(node, start)
  range.setEnd(node, end)
  return range
}

// Types the translated texts on the screen, all together, each with its own amber cursor.
// The real text is never touched: we only paint the letters still to be typed as invisible, so the
// page doesn't jump and screen readers get the whole text. Styles: ::highlight() in globals.css
function typeNewTexts(knownTexts: string[]) {
  const newNodes = getTextNodes().filter((node) => {
    const isNew = !knownTexts.includes(node.data)
    return isNew && node.parentElement && isOnScreen(node.parentElement)
  })
  const startTime = performance.now()
  let frame = 0

  const draw = () => {
    // From 0 (start) to 1 (finished)
    const progress = Math.min((performance.now() - startTime) / DURATION_MS, 1)
    const untyped = new Highlight()
    const cursors = new Highlight()

    newNodes.forEach((node) => {
      const typedLetters = Math.floor(node.length * progress)
      if (typedLetters >= node.length) return

      untyped.add(createRange(node, typedLetters, node.length))
      cursors.add(createRange(node, typedLetters, typedLetters + 1))
    })

    CSS.highlights.set('untyped', untyped)
    CSS.highlights.set('typing-cursor', cursors)

    if (progress < 1) {
      frame = requestAnimationFrame(draw)
    } else {
      clear()
    }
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
    const knownTexts = oldTexts
    oldTexts = null

    const isSupported = 'highlights' in CSS
    const isStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!knownTexts || !isSupported || isStill) return

    return typeNewTexts(knownTexts)
  }, [locale])

  return null
}
