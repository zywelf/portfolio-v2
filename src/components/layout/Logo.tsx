const BRACE_CLASS =
  'h-[1.2em] w-[0.36em] fill-primary motion-safe:animate-brace motion-safe:group-hover:animate-brace-fast'

// Site logo: the name between two pixel braces, like { zywel }
export default function Logo() {
  return (
    <a
      href="#hero"
      className="group inline-flex items-center gap-2 font-heading text-2xl leading-none text-foreground md:text-3xl"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 3 10"
        shapeRendering="crispEdges"
        className={`${BRACE_CLASS} [--brace:-0.12em]`}
      >
        <path d="M1 0h2v1h-2zM1 1h1v3h-1zM0 4h1v2h-1zM1 6h1v3h-1zM1 9h2v1h-2z" />
      </svg>
      <span>zywel</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 3 10"
        shapeRendering="crispEdges"
        className={`${BRACE_CLASS} [--brace:0.12em]`}
      >
        <path d="M0 0h2v1h-2zM1 1h1v3h-1zM2 4h1v2h-1zM1 6h1v3h-1zM0 9h2v1h-2z" />
      </svg>
    </a>
  )
}
