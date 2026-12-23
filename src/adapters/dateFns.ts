import { TZDate } from '@date-fns/tz'
import {
  addDays,
  addHours,
  addMinutes,
  addMonths,
  addSeconds,
  addWeeks,
  addYears,
  differenceInDays,
  differenceInHours,
  differenceInMinutes,
  differenceInMonths,
  differenceInSeconds,
  differenceInWeeks,
  differenceInYears,
  endOfDay,
  endOfHour,
  endOfMinute,
  endOfMonth,
  endOfWeek,
  endOfYear,
  format,
  isValid,
  parse,
  startOfDay,
  startOfHour,
  startOfMinute,
  startOfMonth,
  startOfWeek,
  startOfYear,
  subDays,
  subHours,
  subMinutes,
  subMonths,
  subSeconds,
  subWeeks,
  subYears,
} from 'date-fns'
import { de, enGB, enUS, fr, ja, zhCN } from 'date-fns/locale'
import type { DateAdapter, PlaygroundInput, TimeUnit } from '../types'
import { isoLocal, overflowNote, splitInput } from './shared'

function localeOf(locale: string) {
  switch (locale) {
    case 'en-GB':
      return enGB
    case 'de':
      return de
    case 'fr':
      return fr
    case 'ja':
      return ja
    case 'zh-CN':
      return zhCN
    default:
      return enUS
  }
}

function makeDate(input: PlaygroundInput): TZDate {
  const { year, month, day, hour, minute } = splitInput(input)
  return new TZDate(year, month - 1, day, hour, minute, 0, input.tz)
}

function shift(date: TZDate, amount: number, unit: TimeUnit, subtract: boolean): TZDate {
  const n = subtract ? -amount : amount
  switch (unit) {
    case 'year':
      return n >= 0 ? addYears(date, n) : subYears(date, -n)
    case 'month':
      return n >= 0 ? addMonths(date, n) : subMonths(date, -n)
    case 'week':
      return n >= 0 ? addWeeks(date, n) : subWeeks(date, -n)
    case 'day':
      return n >= 0 ? addDays(date, n) : subDays(date, -n)
    case 'hour':
      return n >= 0 ? addHours(date, n) : subHours(date, -n)
    case 'minute':
      return n >= 0 ? addMinutes(date, n) : subMinutes(date, -n)
    case 'second':
      return n >= 0 ? addSeconds(date, n) : subSeconds(date, -n)
  }
}

function bound(date: TZDate, unit: TimeUnit, end: boolean): TZDate {
  if (end) {
    switch (unit) {
      case 'year':
        return endOfYear(date)
      case 'month':
        return endOfMonth(date)
      case 'week':
        return endOfWeek(date)
      case 'day':
        return endOfDay(date)
      case 'hour':
        return endOfHour(date)
      case 'minute':
        return endOfMinute(date)
      case 'second':
        return date
    }
  }
  switch (unit) {
    case 'year':
      return startOfYear(date)
    case 'month':
      return startOfMonth(date)
    case 'week':
      return startOfWeek(date)
    case 'day':
      return startOfDay(date)
    case 'hour':
      return startOfHour(date)
    case 'minute':
      return startOfMinute(date)
    case 'second':
      return date
  }
}

function diffValue(from: TZDate, unit: TimeUnit): number {
  const now = TZDate.tz(from.timeZone ?? 'UTC')
  switch (unit) {
    case 'year':
      return differenceInYears(now, from)
    case 'month':
      return differenceInMonths(now, from)
    case 'week':
      return differenceInWeeks(now, from)
    case 'day':
      return differenceInDays(now, from)
    case 'hour':
      return differenceInHours(now, from)
    case 'minute':
      return differenceInMinutes(now, from)
    case 'second':
      return differenceInSeconds(now, from)
  }
}

function show(date: Date, locale: string): string {
  return format(date, 'yyyy-MM-dd HH:mm xxx', { locale: localeOf(locale) })
}

export const dateFnsAdapter: DateAdapter = {
  id: 'date-fns',
  name: 'date-fns',
  run(input) {
    const locale = localeOf(input.locale)
    const source = makeDate(input)
    const parts = splitInput(input)
    const overflow = overflowNote(
      input,
      source.getFullYear(),
      source.getMonth() + 1,
      source.getDate(),
    )

    try {
      if (input.op === 'parse') {
        const parsed = parse(`${input.date} ${input.time}`, 'yyyy-MM-dd HH:mm', source, {
          locale,
        })
        if (!isValid(parsed)) {
          return {
            output: 'Invalid Date',
            code: `parse('${input.date} ${input.time}', 'yyyy-MM-dd HH:mm', new TZDate())`,
            notes: 'date-fns parse returned an invalid date.',
            error: 'Invalid Date',
          }
        }
        return {
          output: show(parsed, input.locale),
          code: `parse('${input.date} ${input.time}', 'yyyy-MM-dd HH:mm', new TZDate(${parts.year}, ${parts.month - 1}, ${parts.day}, ${parts.hour}, ${parts.minute}, '${input.tz}'))`,
          notes: overflow || 'Parsed with an explicit pattern in the selected zone.',
        }
      }

      if (input.op === 'format') {
        return {
          output: format(source, 'PPpp', { locale }),
          code: `format(new TZDate(${parts.year}, ${parts.month - 1}, ${parts.day}, ${parts.hour}, ${parts.minute}, '${input.tz}'), 'PPpp', { locale })`,
          notes: overflow || `Locale ${input.locale}, zone ${input.tz}.`,
        }
      }

      if (input.op === 'add' || input.op === 'subtract') {
        const next = shift(source, input.amount, input.unit, input.op === 'subtract')
        const fn = input.op === 'add' ? `add${capitalize(input.unit)}s` : `sub${capitalize(input.unit)}s`
        return {
          output: show(next, input.locale),
          code: `${fn}(zoned, ${input.amount})`,
          notes: overflow || `Arithmetic runs in ${input.tz}.`,
        }
      }

      if (input.op === 'startOf' || input.op === 'endOf') {
        const next = bound(source, input.unit, input.op === 'endOf')
        return {
          output: show(next, input.locale),
          code: `${input.op}${capitalize(input.unit)}(zoned)`,
          notes: overflow,
        }
      }

      if (input.op === 'diff') {
        const value = diffValue(source, input.unit)
        return {
          output: `${value} ${input.unit}${Math.abs(value) === 1 ? '' : 's'}`,
          code: `differenceIn${capitalize(input.unit)}s(TZDate.tz('${input.tz}'), zoned)`,
          notes: 'Difference from the input instant to now in the selected zone.',
        }
      }

      const converted = new TZDate(source, input.toTz)
      return {
        output: show(converted, input.locale),
        code: `new TZDate(zoned, '${input.toTz}')`,
        notes: `Converted from ${input.tz} to ${input.toTz}.`,
      }
    } catch (error) {
      return {
        output: 'Error',
        code: `// ${isoLocal(input)}`,
        notes: '',
        error: error instanceof Error ? error.message : 'Unknown error',
      }
    }
  },
}

function capitalize(unit: TimeUnit): string {
  return unit.charAt(0).toUpperCase() + unit.slice(1)
}
