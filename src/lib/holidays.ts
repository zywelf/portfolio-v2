import type { MascotHoliday } from '@/types'

const DAY_MS = 24 * 60 * 60 * 1000

// Days are plain numbers, so they are easy to add and compare. Example: christmas + 1 is December 26
function toDay(year: number, month: number, day: number) {
  return Date.UTC(year, month - 1, day) / DAY_MS
}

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

type Period = {
  holiday: MascotHoliday
  first: number
  last: number
}

// Without the last day, the holiday lasts one day only
function createPeriod(holiday: MascotHoliday, first: number, last = first): Period {
  return { holiday, first, last }
}

function getPeriods(year: number): Period[] {
  const easter = getEaster(year)
  // Last day of Carnival, always 47 days before Easter
  const shroveTuesday = easter - 47

  return [
    createPeriod('newYear', toDay(year, 1, 1), toDay(year, 1, 5)),
    createPeriod('epiphany', toDay(year, 1, 6)),
    createPeriod('carnival', shroveTuesday - 5, shroveTuesday),
    createPeriod('valentine', toDay(year, 2, 14)),
    createPeriod('womensDay', toDay(year, 3, 8)),
    createPeriod('piDay', toDay(year, 3, 14)),
    // From Palm Sunday to Easter Monday
    createPeriod('easter', easter - 7, easter + 1),
    createPeriod('liberation', toDay(year, 4, 25)),
    createPeriod('labourDay', toDay(year, 5, 1)),
    createPeriod('republicDay', toDay(year, 6, 2)),
    createPeriod('ferragosto', toDay(year, 8, 10), toDay(year, 8, 20)),
    // Day number 256 of the year: September 13, or 12 in leap years
    createPeriod('programmersDay', toDay(year, 1, 1) + 255),
    createPeriod('halloween', toDay(year, 10, 25), toDay(year, 10, 31)),
    createPeriod('birthday', toDay(year, 12, 1), toDay(year, 12, 9)),
    createPeriod('christmas', toDay(year, 12, 10), toDay(year, 12, 31)),
  ]
}

// Today's date in Italy, wherever the server is. Example: [2026, 12, 25]
function getItalianDate(date: Date) {
  // The en-CA format is "2026-12-25"
  const formatter = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' })
  const parts = formatter.format(date).split('-')
  return parts.map((part) => Number(part))
}

// The holiday of a given moment, or null on normal days
export function getHoliday(date: Date): MascotHoliday | null {
  const [year, month, day] = getItalianDate(date)
  const today = toDay(year, month, day)

  const activePeriods = getPeriods(year).filter((period) => today >= period.first && today <= period.last)
  if (activePeriods.length === 0) return null

  // When two holidays share a day the shortest wins. Example: Valentine's Day during Carnival
  const getLength = (period: Period) => period.last - period.first
  activePeriods.sort((a, b) => getLength(a) - getLength(b))
  return activePeriods[0].holiday
}
