const SIDE_BUTTON = 'absolute w-1 bg-zinc-600'

// Smartphone body around the demo app: metal edge, black bezel, side buttons, camera and home bar.
// The screen is 390px wide, and shrinks together with the body on small phones
export default function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-full max-w-105.5 animate-rise motion-reduce:animate-none rounded-phone border-4 border-zinc-600 bg-black p-2 sm:p-3">
      {/* Left: silent switch, volume up, volume down. Right: power */}
      <span aria-hidden="true" className={`${SIDE_BUTTON} top-28 -left-2 h-8 rounded-l-sm`} />
      <span aria-hidden="true" className={`${SIDE_BUTTON} top-44 -left-2 h-14 rounded-l-sm`} />
      <span aria-hidden="true" className={`${SIDE_BUTTON} top-62 -left-2 h-14 rounded-l-sm`} />
      <span aria-hidden="true" className={`${SIDE_BUTTON} top-48 -right-2 h-20 rounded-r-sm`} />

      <div className="relative">
        {children}
        {/* Front camera, centered in the status bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2.5 left-1/2 z-50 flex h-7 w-24 -translate-x-1/2 items-center justify-end rounded-full bg-black pr-2"
        >
          <span className="size-3 rounded-full border-2 border-zinc-800 bg-blue-950" />
        </div>
        {/* Home bar: grey, so it shows on both themes of the app */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-1/2 z-50 h-1 w-32 -translate-x-1/2 rounded-full bg-zinc-500"
        />
      </div>
    </div>
  )
}
