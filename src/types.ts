export type Operation =
  | 'format'
  | 'parse'
  | 'add'
  | 'subtract'
  | 'startOf'
  | 'endOf'
  | 'diff'
  | 'convertTz'

export type TimeUnit =
  | 'year'
  | 'month'
  | 'week'
  | 'day'
  | 'hour'
  | 'minute'
  | 'second'

export interface PlaygroundInput {
  date: string
  time: string
  tz: string
  locale: string
  op: Operation
  amount: number
  unit: TimeUnit
  toTz: string
}

export interface AdapterResult {
  output: string
  code: string
  notes: string
  error?: string
  mutationWarning?: string
}

export interface DateAdapter {
  id: string
  name: string
  legacy?: boolean
  stub?: boolean
  run: (input: PlaygroundInput) => AdapterResult
}

export interface LibraryMeta {
  id: string
  name: string
  style: string
  immutable: boolean
  treeShakeable: boolean | string
  timezone: string
  calendars: string
  typescript: string
  status: string
  legacy: boolean
}
