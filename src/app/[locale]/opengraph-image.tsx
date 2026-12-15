import { ImageResponse } from 'next/og'

// Preview shown when the site link is shared, for example on LinkedIn or WhatsApp
export const alt = 'Zywel Fankam | Full Stack Developer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Same colors as the dark theme. CSS variables and Tailwind classes don't work inside this image
const COLORS = {
  background: '#09090b',
  card: '#18181b',
  border: '#3f3f46',
  text: '#f4f4f5',
  muted: '#9f9fa9',
  amber: '#ffb86a',
}

// Same braces as the site logo (see Logo.tsx)
const LEFT_BRACE = 'M1 0h2v1h-2zM1 1h1v3h-1zM0 4h1v2h-1zM1 6h1v3h-1zM1 9h2v1h-2z'
const RIGHT_BRACE = 'M0 0h2v1h-2zM1 1h1v3h-1zM2 4h1v2h-1zM1 6h1v3h-1zM0 9h2v1h-2z'

function Brace({ path }: { path: string }) {
  return (
    <svg width={54} height={180} viewBox="0 0 3 10" fill={COLORS.amber} shapeRendering="crispEdges">
      <path d={path} />
    </svg>
  )
}

// Gets a font file from Google Fonts. If it fails the image is still drawn, with the default font
async function loadFont(name: string) {
  try {
    const css = await fetch(`https://fonts.googleapis.com/css2?family=${name.replaceAll(' ', '+')}`, {
      cache: 'force-cache',
    }).then((res) => res.text())
    const url = css.match(/src: url\((.+?)\) format\('truetype'\)/)?.[1]
    if (!url) return []
    const res = await fetch(url, { cache: 'force-cache' })
    return res.ok ? [{ name, data: await res.arrayBuffer() }] : []
  } catch {
    return []
  }
}

export default async function OpengraphImage() {
  const fonts = (await Promise.all([loadFont('Jersey 10'), loadFont('JetBrains Mono')])).flat()

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        padding: 56,
        background: COLORS.background,
        color: COLORS.text,
      }}
    >
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 64px',
          background: COLORS.card,
          border: `4px solid ${COLORS.border}`,
          boxShadow: `14px 14px 0 ${COLORS.amber}`,
          fontFamily: 'JetBrains Mono',
        }}
      >
        <div style={{ fontSize: 30, color: COLORS.amber }}>{'> whoami'}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 32, marginTop: 28 }}>
          <Brace path={LEFT_BRACE} />
          <div style={{ fontFamily: 'Jersey 10', fontSize: 210, lineHeight: 1 }}>zywel</div>
          <Brace path={RIGHT_BRACE} />
        </div>
        <div style={{ fontFamily: 'Jersey 10', fontSize: 72, marginTop: 20, color: COLORS.amber }}>
          Full Stack Developer
        </div>
        <div style={{ fontSize: 28, marginTop: 12, color: COLORS.muted }}>React · Next.js · Django · AI</div>
      </div>
    </div>,
    { ...size, fonts: fonts.length ? fonts : undefined }
  )
}
