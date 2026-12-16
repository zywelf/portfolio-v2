import { isOnScreen } from './utils'

// True when the visitor can see at least one mascot
export function isMascotOnScreen() {
  if (document.hidden) return false

  const mascots = [...document.querySelectorAll('[data-mascot]')]
  return mascots.some((mascot) => isOnScreen(mascot))
}

// Adds a line of snow on top of both braces: "[" on the left one, "]" on the right one
export function addSnow(rows: string[]) {
  const snowyRows = [...rows]

  const addSnowOn = (brace: string, snow: string) => {
    const top = rows.findIndex((row) => row.includes(brace))
    const rowAbove = snowyRows[top - 1].split('')
    // Where there is a piece of brace below, put the snow
    const snowyRow = rowAbove.map((char, x) => (rows[top][x] === brace ? snow : char))
    snowyRows[top - 1] = snowyRow.join('')
  }

  addSnowOn('{', '[')
  addSnowOn('}', ']')
  return snowyRows
}
