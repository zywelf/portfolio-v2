import Link from 'next/link'

const BRACE_CLASS = 'h-[1.2em] w-[0.36em] fill-primary'

// Site logo: the name between two pixel braces, like { zywel }
export default function Logo() {
  return (
    <Link
      href="#hero"
      className="inline-flex items-center gap-2 font-heading text-xl leading-none font-bold text-foreground md:text-2xl"
    >
      <svg aria-hidden="true" viewBox="0 0 3 10" shapeRendering="crispEdges" className={BRACE_CLASS}>
        <path d="M1 0h2v1h-2zM1 1h1v3h-1zM0 4h1v2h-1zM1 6h1v3h-1zM1 9h2v1h-2z" />
      </svg>
      <span>zywel</span>
      <svg aria-hidden="true" viewBox="0 0 3 10" shapeRendering="crispEdges" className={BRACE_CLASS}>
        <path d="M0 0h2v1h-2zM1 1h1v3h-1zM2 4h1v2h-1zM1 6h1v3h-1zM0 9h2v1h-2z" />
      </svg>
    </Link>
  )
}
