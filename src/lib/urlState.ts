import { DEFAULT_INPUT, OPERATIONS, TIMEZONES, UNITS } from '../data/options'
import type { Operation, PlaygroundInput, TimeUnit } from '../types'

const OPS = new Set(OPERATIONS.map((item) => item.id))
const UNIT_IDS = new Set(UNITS.map((item) => item.id))

function isDate(value: string | null): value is string {
  return Boolean(value && /^\d{4}-\d{2}-\d{2}$/.test(value))
}

function isTime(value: string | null): value is string {
  return Boolean(value && /^\d{2}:\d{2}$/.test(value))
}

export function inputFromSearch(params: URLSearchParams, fallback: PlaygroundInput): PlaygroundInput {
  const op = params.get('op')
  const unit = params.get('unit')
  const amount = Number(params.get('amount'))
  const tz = params.get('tz')
  const toTz = params.get('to')
  const locale = params.get('locale')

  return {
    date: isDate(params.get('date')) ? params.get('date')! : fallback.date,
    time: isTime(params.get('time')) ? params.get('time')! : fallback.time,
    tz: tz || fallback.tz,
    locale: locale || fallback.locale,
    op: op && OPS.has(op as Operation) ? (op as Operation) : fallback.op,
    amount: Number.isFinite(amount) && amount !== 0 ? amount : fallback.amount,
    unit: unit && UNIT_IDS.has(unit as TimeUnit) ? (unit as TimeUnit) : fallback.unit,
    toTz: toTz || fallback.toTz,
  }
}

export function searchFromInput(input: PlaygroundInput): URLSearchParams {
  const params = new URLSearchParams()
  params.set('date', input.date)
  params.set('time', input.time)
  params.set('tz', input.tz)
  params.set('locale', input.locale)
  params.set('op', input.op)
  params.set('amount', String(input.amount))
  params.set('unit', input.unit)
  if (input.op === 'convertTz') params.set('to', input.toTz)
  return params
}

export function playgroundPath(input: Partial<PlaygroundInput> = {}): string {
  const merged = { ...DEFAULT_INPUT, ...input }
  return `/playground?${searchFromInput(merged).toString()}`
}

export function knownTimezone(tz: string): boolean {
  return TIMEZONES.includes(tz) || tz.includes('/')
}
