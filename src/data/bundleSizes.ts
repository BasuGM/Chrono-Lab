export type BundleOp =
  | 'format'
  | 'parse'
  | 'arithmetic'
  | 'timezone'
  | 'locale'
  | 'duration'

export const BUNDLE_OPS: { id: BundleOp; label: string }[] = [
  { id: 'format', label: 'Format' },
  { id: 'parse', label: 'Parse' },
  { id: 'arithmetic', label: 'Add / subtract' },
  { id: 'timezone', label: 'Time zone' },
  { id: 'locale', label: 'Locale' },
  { id: 'duration', label: 'Duration / diff' },
]

export const BUNDLE_PRESETS: {
  id: string
  label: string
  ops: BundleOp[]
}[] = [
  { id: 'format', label: 'Format only', ops: ['format'] },
  {
    id: 'timezone',
    label: 'Timezone dashboard',
    ops: ['format', 'timezone', 'locale'],
  },
  {
    id: 'calendar',
    label: 'Full calendar',
    ops: ['format', 'parse', 'arithmetic', 'timezone', 'locale', 'duration'],
  },
]

/** Precomputed gzip estimates in kilobytes. */
const SIZE_TABLE: Record<string, Record<BundleOp, number>> = {
  'date-fns': {
    format: 2.4,
    parse: 1.8,
    arithmetic: 2.1,
    timezone: 3.6,
    locale: 2.2,
    duration: 1.4,
  },
  dayjs: {
    format: 3.0,
    parse: 0.8,
    arithmetic: 0.6,
    timezone: 2.4,
    locale: 1.6,
    duration: 0.7,
  },
  luxon: {
    format: 18.6,
    parse: 1.2,
    arithmetic: 1.4,
    timezone: 2.1,
    locale: 1.8,
    duration: 1.6,
  },
  internationalized: {
    format: 8.4,
    parse: 2.2,
    arithmetic: 2.0,
    timezone: 3.1,
    locale: 1.4,
    duration: 1.5,
  },
  temporal: {
    format: 0.4,
    parse: 0.3,
    arithmetic: 0.3,
    timezone: 0.3,
    locale: 0.4,
    duration: 0.3,
  },
  moment: {
    format: 16.8,
    parse: 4.2,
    arithmetic: 3.6,
    timezone: 8.4,
    locale: 12.2,
    duration: 3.1,
  },
}

const BASE: Record<string, number> = {
  'date-fns': 0,
  dayjs: 2.9,
  luxon: 0,
  internationalized: 4.8,
  temporal: 0,
  moment: 18.6,
}

export function estimateSize(libraryId: string, ops: BundleOp[]): number {
  const table = SIZE_TABLE[libraryId]
  if (!table) return 0
  const unique = [...new Set(ops)]
  const parts = unique.reduce((sum, op) => sum + table[op], 0)
  const total = (BASE[libraryId] ?? 0) + parts
  return Math.round(total * 10) / 10
}

export const TEMPORAL_POLYFILL_KB = 19.4
