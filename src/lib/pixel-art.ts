type Pixel = [x: number, y: number]

export type PixelPart = {
  fill: string
  outline: string
}

// One 1x1 square per pixel, written as an SVG path. Example: pixel [3, 5] -> "M3 5h1v1h-1z"
const toPath = (pixels: Pixel[]) => pixels.map(([x, y]) => `M${x} ${y}h1v1h-1z`).join('')

/**
 * Turns a drawing made of characters into SVG paths, one part per character ("." is empty).
 * Keeping the parts separate lets us color and move them on their own, for example only the eyes.
 * Each part also gets its outline: the empty pixels right above, below, left and right of it.
 */
export function drawPixels(rows: string[]): Record<string, PixelPart> {
  const pixels: Record<string, Pixel[]> = {}
  rows.forEach((row, y) =>
    [...row].forEach((char, x) => {
      if (char !== '.') (pixels[char] ??= []).push([x, y])
    })
  )

  const isEmpty = ([x, y]: Pixel) => (rows[y]?.[x] ?? '.') === '.'

  return Object.fromEntries(
    Object.entries(pixels).map(([char, part]) => {
      const around = part
        .flatMap(([x, y]): Pixel[] => [
          [x, y - 1],
          [x, y + 1],
          [x - 1, y],
          [x + 1, y],
        ])
        .filter(isEmpty)
      const outline = new Map(around.map((pixel) => [pixel.join(), pixel]))
      return [char, { fill: toPath(part), outline: toPath([...outline.values()]) }]
    })
  )
}
