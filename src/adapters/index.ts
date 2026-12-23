import type { AdapterResult, DateAdapter, PlaygroundInput } from '../types'
import { dateFnsAdapter } from './dateFns'
import { dayjsAdapter } from './dayjs'
import { luxonAdapter } from './luxon'
import { stubAdapters } from './stubs'

export const adapters: DateAdapter[] = [
  dateFnsAdapter,
  dayjsAdapter,
  luxonAdapter,
  ...stubAdapters,
]

export interface ColumnResult {
  adapter: DateAdapter
  result: AdapterResult
}

export function runComparison(input: PlaygroundInput): ColumnResult[] {
  return adapters.map((adapter) => ({
    adapter,
    result: adapter.run(input),
  }))
}
