'use client'
import { useEffect } from 'react'
import { useSelectedLayoutSegments } from 'next/navigation'

const COLUMNS = 8
const STAGGER_SECONDS = 0.05
const STORAGE_KEY = 'pixel-wipe'

// Runs before the first paint: hides the curtain when this page was already the last one shown
// in this tab, for example after a reload
const HIDE_IF_SEEN = `try{if(sessionStorage.getItem('${STORAGE_KEY}')===location.pathname.split('/').slice(2).join('/'))document.getElementById('${STORAGE_KEY}').hidden=true}catch(e){}`

// Amber pixel curtain that covers the screen and pulls away one column at a time.
// It plays on the first visit and on every page change, not on #links or when switching language.
export default function PixelWipe() {
  // The page without its language. Example: /it/projects/task-manager-app -> projects/task-manager-app
  const page = useSelectedLayoutSegments().slice(1).join('/')
  const isHome = page === ''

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
        {Array.from({ length: COLUMNS }).map((_, i) => (
          <span
            key={i}
            // Home: goes up, left to right. Other pages: goes down, right to left.
            // The 1px overlap hides the thin lines that can show between columns
            className={`flex-1 animate-wipe bg-primary not-last:-mr-px ${isHome ? 'origin-top' : 'origin-bottom'}`}
            style={{ animationDelay: `${(isHome ? i : COLUMNS - 1 - i) * STAGGER_SECONDS}s` }}
          />
        ))}
      </div>
      {/* text/plain in the browser: the script only has to run in the HTML sent by the server */}
      <script
        type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: HIDE_IF_SEEN }}
      />
    </>
  )
}
