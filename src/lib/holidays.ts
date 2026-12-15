import type { MascotHoliday } from '@/types'

const DAY_MS = 24 * 60 * 60 * 1000

// Days are plain numbers, so they are easy to add and compare. Example: christmas + 1 is December 26
const toDay = (year: number, month: number, day: number) => Date.UTC(year, month - 1, day) / DAY_MS

// Easter Sunday changes every year. This is the "anonymous Gregorian" formula, it works for any year
function getEaster(year: number) {
  const a = year % 19
  const b = Math.floor(year / 100)
  const c = year % 100
  const d = Math.floor(b / 4)
  const e = b % 4
  const f = Math.floor((b + 8) / 25)
  const g = Math.floor((b - f + 1) / 3)
  const h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4)
  const k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const n = h + l - 7 * m + 114
  return toDay(year, Math.floor(n / 31), (n % 31) + 1)
}

type Period = { holiday: MascotHoliday; first: number; last: number }

function getPeriods(year: number): Period[] {
  const easter = getEaster(year)
  // Last day of Carnival, always 47 days before Easter
  const shroveTuesday = easter - 47

  const period = (holiday: MascotHoliday, first: number, last = first): Period => ({ holiday, first, last })

  return [
    period('newYear', toDay(year, 1, 1), toDay(year, 1, 5)),
    period('epiphany', toDay(year, 1, 6)),
    period('carnival', shroveTuesday - 5, shroveTuesday),
    period('valentine', toDay(year, 2, 14)),
    period('womensDay', toDay(year, 3, 8)),
    period('piDay', toDay(year, 3, 14)),
    // From Palm Sunday to Easter Monday
    period('easter', easter - 7, easter + 1),
    period('liberation', toDay(year, 4, 25)),
    period('labourDay', toDay(year, 5, 1)),
    period('republicDay', toDay(year, 6, 2)),
    period('ferragosto', toDay(year, 8, 10), toDay(year, 8, 20)),
    // Day number 256 of the year: September 13, or 12 in leap years
    period('programmersDay', toDay(year, 1, 1) + 255),
    period('halloween', toDay(year, 10, 25), toDay(year, 10, 31)),
    period('birthday', toDay(year, 12, 1), toDay(year, 12, 9)),
    period('christmas', toDay(year, 12, 10), toDay(year, 12, 31)),
  ]
}

/**
 * The holiday of a given moment, or null on normal days. The day is the one in Italy, wherever the server is.
 * When two holidays share a day the shortest wins. Example: Valentine's Day during Carnival.
 */
export function getHoliday(date: Date): MascotHoliday | null {
  // "2026-12-25"
  const [year, month, day] = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' })
    .format(date)
    .split('-')
    .map(Number)
  const today = toDay(year, month, day)

  const active = getPeriods(year).filter(({ first, last }) => today >= first && today <= last)
  active.sort((a, b) => a.last - a.first - (b.last - b.first))
  return active[0]?.holiday ?? null
}
