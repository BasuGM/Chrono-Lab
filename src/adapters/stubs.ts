import type { DateAdapter } from '../types'

function stub(id: string, name: string, notes: string, legacy = false): DateAdapter {
  return {
    id,
    name,
    legacy,
    stub: true,
    run() {
      return {
        output: '—',
        code: `// ${name} adapter is not wired in this build`,
        notes,
      }
    },
  }
}

export const stubAdapters: DateAdapter[] = [
  stub(
    'internationalized',
    '@internationalized/date',
    'Not wired in this build. Compare lists calendar and timezone traits.',
  ),
  stub(
    'temporal',
    'Temporal',
    'Not wired in this build. Native Temporal may need a polyfill.',
  ),
  stub(
    'moment',
    'Moment.js',
    'Legacy. Not wired in this build. Moment mutates in place.',
    true,
  ),
]
