import type { PlaygroundInput } from '../types'

export interface EdgeCase {
  id: string
  label: string
  input: Partial<PlaygroundInput>
}

export const EDGE_CASES: EdgeCase[] = [
  {
    id: 'dst',
    label: 'DST spring-forward',
    input: {
      date: '2026-03-08',
      time: '02:30',
      tz: 'America/New_York',
      op: 'format',
    },
  },
  {
    id: 'leap',
    label: 'Leap day',
    input: {
      date: '2024-02-29',
      time: '12:00',
      tz: 'UTC',
      op: 'add',
      amount: 1,
      unit: 'year',
    },
  },
  {
    id: 'overflow',
    label: 'Month-end overflow',
    input: {
      date: '2026-01-31',
      time: '12:00',
      tz: 'UTC',
      op: 'add',
      amount: 1,
      unit: 'month',
    },
  },
  {
    id: 'invalid',
    label: 'Invalid date',
    input: {
      date: '2026-02-31',
      time: '12:00',
      tz: 'UTC',
      op: 'parse',
    },
  },
  {
    id: 'offset',
    label: 'Zone offset',
    input: {
      date: '2026-12-23',
      time: '12:00',
      tz: 'Asia/Kolkata',
      op: 'convertTz',
      toTz: 'UTC',
    },
  },
]
