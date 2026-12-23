import type { PlaygroundInput, TimeUnit } from '../types'

export function pad(value: number): string {
  return String(value).padStart(2, '0')
}

export function splitInput(input: PlaygroundInput): {
  year: number
  month: number
  day: number
  hour: number
  minute: number
} {
  const [year, month, day] = input.date.split('-').map(Number)
  const [hour, minute] = input.time.split(':').map(Number)
  return { year, month, day, hour, minute }
}

export function isoLocal(input: PlaygroundInput): string {
  return `${input.date}T${input.time}:00`
}

export function overflowNote(
  input: PlaygroundInput,
  year: number,
  month: number,
  day: number,
): string {
  const parts = splitInput(input)
  if (parts.year !== year || parts.month !== month || parts.day !== day) {
    return 'The library overflowed this input to a nearby valid date.'
  }
  return ''
}

export function unitLabel(unit: TimeUnit, amount = 1): string {
  return amount === 1 ? unit : `${unit}s`
}

export function localNowParts(): Pick<PlaygroundInput, 'date' | 'time' | 'tz' | 'locale'> {
  const now = new Date()
  const resolved = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
  const tz = resolved === 'Asia/Calcutta' ? 'Asia/Kolkata' : resolved
  const locale = navigator.language || 'en-US'
  return {
    date: `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`,
    time: `${pad(now.getHours())}:${pad(now.getMinutes())}`,
    tz,
    locale: LOCALES_SAFE.has(locale) ? locale : locale.startsWith('en') ? 'en-US' : 'en-US',
  }
}

const LOCALES_SAFE = new Set(['en-US', 'en-GB', 'de', 'fr', 'ja', 'zh-CN'])
