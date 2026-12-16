type Pixel = [x: number, y: number]

export type PixelPart = {
  fill: string
  outline: string
}

// One 1x1 square per pixel, written as an SVG path. Example: pixel [3, 5] -> "M3 5h1v1h-1z"
function toPath(pixels: Pixel[]) {
  return pixels.map(([x, y]) => `M${x} ${y}h1v1h-1z`).join('')
}

// Groups the pixels by character. Example: { o: [[9, 7], [10, 7]], m: [[12, 12]] }
function groupPixels(rows: string[]) {
  const pixels: Record<string, Pixel[]> = {}

  rows.forEach((row, y) => {
    row.split('').forEach((char, x) => {
      if (char === '.') return
      if (!pixels[char]) {
        pixels[char] = []
      }
      pixels[char].push([x, y])
    })
  })
  return pixels
}

// The empty pixels right above, below, left and right of a part
function getOutline(part: Pixel[], rows: string[]) {
  const outline: Pixel[] = []

  part.forEach(([x, y]) => {
    const neighbours: Pixel[] = [
      [x, y - 1],
      [x, y + 1],
      [x - 1, y],
      [x + 1, y],
    ]
    neighbours.forEach(([nearX, nearY]) => {
      // Outside the drawing there is no character, so it counts as empty
      const char = rows[nearY]?.[nearX] ?? '.'
      const isAlreadyThere = outline.some(([outlineX, outlineY]) => outlineX === nearX && outlineY === nearY)
      if (char === '.' && !isAlreadyThere) {
        outline.push([nearX, nearY])
      }
    })
  })
  return outline
}

// Turns a drawing made of characters into SVG paths, one part per character ("." is empty).
// The parts are separate so each one has its color and its animation, for example only the eyes
export function drawPixels(rows: string[]) {
  const parts: Record<string, PixelPart> = {}
  const pixels = groupPixels(rows)

  Object.keys(pixels).forEach((char) => {
    parts[char] = {
      fill: toPath(pixels[char]),
      outline: toPath(getOutline(pixels[char], rows)),
    }
  })
  return parts
}
