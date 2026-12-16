// The two pixel braces, also used by the preview image of shared links
export const LEFT_BRACE = 'M1 0h2v1h-2zM1 1h1v3h-1zM0 4h1v2h-1zM1 6h1v3h-1zM1 9h2v1h-2z'
export const RIGHT_BRACE = 'M0 0h2v1h-2zM1 1h1v3h-1zM2 4h1v2h-1zM1 6h1v3h-1zM0 9h2v1h-2z'

type BraceProps = {
  path: string
  className: string
}

function Brace({ path, className }: BraceProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 3 10"
      shapeRendering="crispEdges"
      className={`h-[1.2em] w-[0.36em] fill-primary motion-safe:animate-brace motion-safe:group-hover:animate-brace-fast ${className}`}
    >
      <path d={path} />
    </svg>
  )
}

// Site logo: the name between two pixel braces, like { zywel }
export default function Logo() {
  return (
    <a
      href="#hero"
      className="group inline-flex items-center gap-2 font-heading text-2xl leading-none text-foreground md:text-3xl"
    >
      <Brace path={LEFT_BRACE} className="[--brace:-0.12em]" />
      <span>zywel</span>
      <Brace path={RIGHT_BRACE} className="[--brace:0.12em]" />
    </a>
  )
}
