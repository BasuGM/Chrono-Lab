import type { Operation, TimeUnit } from '../types'

export const OPERATIONS: { id: Operation; label: string }[] = [
  { id: 'format', label: 'Format' },
  { id: 'parse', label: 'Parse' },
  { id: 'add', label: 'Add' },
  { id: 'subtract', label: 'Subtract' },
  { id: 'startOf', label: 'Start of' },
  { id: 'endOf', label: 'End of' },
  { id: 'diff', label: 'Diff' },
  { id: 'convertTz', label: 'Convert zone' },
]

export const UNITS: { id: TimeUnit; label: string }[] = [
  { id: 'year', label: 'Year' },
  { id: 'month', label: 'Month' },
  { id: 'week', label: 'Week' },
  { id: 'day', label: 'Day' },
  { id: 'hour', label: 'Hour' },
  { id: 'minute', label: 'Minute' },
  { id: 'second', label: 'Second' },
]

export const TIMEZONES = [
  'UTC',
  'America/New_York',
  'America/Los_Angeles',
  'Europe/London',
  'Europe/Paris',
  'Asia/Kolkata',
  'Asia/Tokyo',
  'Australia/Sydney',
]

export const LOCALES = [
  { id: 'en-US', label: 'en-US' },
  { id: 'en-GB', label: 'en-GB' },
  { id: 'de', label: 'de' },
  { id: 'fr', label: 'fr' },
  { id: 'ja', label: 'ja' },
  { id: 'zh-CN', label: 'zh-CN' },
]

export const DEFAULT_INPUT: PlaygroundInputDefaults = {
  date: '2026-12-23',
  time: '12:00',
  tz: 'UTC',
  locale: 'en-US',
  op: 'format',
  amount: 1,
  unit: 'day',
  toTz: 'UTC',
}

interface PlaygroundInputDefaults {
  date: string
  time: string
  tz: string
  locale: string
  op: Operation
  amount: number
  unit: TimeUnit
  toTz: string
}

export function needsAmount(op: Operation): boolean {
  return op === 'add' || op === 'subtract'
}

export function needsUnit(op: Operation): boolean {
  return op === 'add' || op === 'subtract' || op === 'startOf' || op === 'endOf' || op === 'diff'
}

export function needsTargetTz(op: Operation): boolean {
  return op === 'convertTz'
}
