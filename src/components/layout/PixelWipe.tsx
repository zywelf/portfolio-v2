'use client'
import { useEffect } from 'react'
import { useSelectedLayoutSegments } from 'next/navigation'

const COLUMNS = [0, 1, 2, 3, 4, 5, 6, 7]
// Each column starts a bit later than the one before
const STAGGER_SECONDS = 0.05
const STORAGE_KEY = 'pixel-wipe'

// Runs before the page is shown: hides the curtain when this page was already the last one shown
// in this tab, for example after a reload. It is a text because it goes inside a <script> tag
const HIDE_IF_SEEN = `
  try {
    const lastPage = sessionStorage.getItem('${STORAGE_KEY}')
    const page = location.pathname.split('/').slice(2).join('/')
    if (lastPage === page) {
      document.getElementById('${STORAGE_KEY}').hidden = true
    }
  } catch {}
`

// Amber pixel curtain that covers the screen and pulls away one column at a time.
// It plays on the first visit and on every page change, not on #links or when switching language.
export default function PixelWipe() {
  // The page without its language. Example: /it/projects/task-manager-app -> projects/task-manager-app
  const page = useSelectedLayoutSegments().slice(1).join('/')
  const isHome = page === ''
  // The script only has to run in the HTML sent by the server: with text/plain the browser ignores it
  const isServer = typeof window === 'undefined'

  // Home: goes up, left to right. Other pages: goes down, right to left
  const direction = isHome ? 'origin-top' : 'origin-bottom'
  const columns = isHome ? COLUMNS : [...COLUMNS].reverse()

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, page)
    } catch {
      // Storage can be blocked by the browser: the curtain then also plays on reload
    }
  }, [page])

  return (
    <>
      {/* A new key makes React recreate the curtain, so the animation starts again on each page */}
      <div
        key={page}
        id={STORAGE_KEY}
        aria-hidden="true"
        suppressHydrationWarning
        className="pointer-events-none fixed inset-0 z-70 flex motion-reduce:hidden"
      >
        {columns.map((position) => (
          <span
            key={position}
            // The 1px overlap hides the thin lines that can show between columns
            className={`flex-1 animate-wipe bg-primary not-last:-mr-px ${direction}`}
            style={{ animationDelay: `${position * STAGGER_SECONDS}s` }}
          />
        ))}
      </div>
      <script
        type={isServer ? 'text/javascript' : 'text/plain'}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: HIDE_IF_SEEN }}
      />
    </>
  )
}
