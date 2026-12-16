import { ImageResponse } from 'next/og'
import { LEFT_BRACE, RIGHT_BRACE } from '@/components/layout/Logo'
import { SITE_TITLE } from '@/lib/site'

// Preview shown when the site link is shared, for example on LinkedIn or WhatsApp
export const alt = SITE_TITLE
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
    const family = name.replaceAll(' ', '+')
    const cssResponse = await fetch(`https://fonts.googleapis.com/css2?family=${family}`, {
      cache: 'force-cache',
    })
    const css = await cssResponse.text()

    // Google answers with some CSS. The font file is the address inside "src: url(...)"
    const match = css.match(/src: url\((.+?)\) format\('truetype'\)/)
    if (!match) return null

    const fontResponse = await fetch(match[1], { cache: 'force-cache' })
    if (!fontResponse.ok) return null

    return { name, data: await fontResponse.arrayBuffer() }
  } catch {
    return null
  }
}

export default async function OpengraphImage() {
  const loadedFonts = await Promise.all([loadFont('Jersey 10'), loadFont('JetBrains Mono')])
  // Without the ones that failed
  const fonts = loadedFonts.filter((font) => font !== null)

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
    { ...size, fonts: fonts.length > 0 ? fonts : undefined }
  )
}
