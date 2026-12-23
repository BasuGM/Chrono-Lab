import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'
import 'dayjs/locale/de'
import 'dayjs/locale/en'
import 'dayjs/locale/en-gb'
import 'dayjs/locale/fr'
import 'dayjs/locale/ja'
import 'dayjs/locale/zh-cn'
import type { DateAdapter, PlaygroundInput, TimeUnit } from '../types'
import { overflowNote, splitInput } from './shared'

dayjs.extend(utc)
dayjs.extend(timezone)
dayjs.extend(customParseFormat)

function localeOf(locale: string): string {
  switch (locale) {
    case 'en-GB':
      return 'en-gb'
    case 'zh-CN':
      return 'zh-cn'
    case 'de':
    case 'fr':
    case 'ja':
      return locale
    default:
      return 'en'
  }
}

function makeDate(input: PlaygroundInput) {
  return dayjs.tz(`${input.date} ${input.time}`, 'YYYY-MM-DD HH:mm', input.tz).locale(localeOf(input.locale))
}

function unitOf(unit: TimeUnit): dayjs.ManipulateType {
  return unit
}

export const dayjsAdapter: DateAdapter = {
  id: 'dayjs',
  name: 'Day.js',
  run(input) {
    const parts = splitInput(input)
    const source = makeDate(input)
    const overflow = overflowNote(input, source.year(), source.month() + 1, source.date())

    try {
      if (!source.isValid()) {
        return {
          output: 'Invalid Date',
          code: `dayjs.tz('${input.date} ${input.time}', 'YYYY-MM-DD HH:mm', '${input.tz}')`,
          notes: 'Day.js marked this value invalid.',
          error: 'Invalid Date',
        }
      }

      if (input.op === 'parse') {
        return {
          output: source.format('YYYY-MM-DD HH:mm Z'),
          code: `dayjs.tz('${input.date} ${input.time}', 'YYYY-MM-DD HH:mm', '${input.tz}')`,
          notes: overflow || 'Parsed with customParseFormat and timezone plugins.',
        }
      }

      if (input.op === 'format') {
        return {
          output: source.format('ddd, MMM D, YYYY h:mm A Z'),
          code: `dayjs.tz('${input.date} ${input.time}', 'YYYY-MM-DD HH:mm', '${input.tz}').locale('${localeOf(input.locale)}').format('ddd, MMM D, YYYY h:mm A Z')`,
          notes: overflow || `Locale ${input.locale}, zone ${input.tz}.`,
        }
      }

      if (input.op === 'add' || input.op === 'subtract') {
        const next =
          input.op === 'add'
            ? source.add(input.amount, unitOf(input.unit))
            : source.subtract(input.amount, unitOf(input.unit))
        return {
          output: next.format('YYYY-MM-DD HH:mm Z'),
          code: `zoned.${input.op}(${input.amount}, '${input.unit}')`,
          notes: overflow || 'Day.js returns a new instance; the original stays intact.',
        }
      }

      if (input.op === 'startOf' || input.op === 'endOf') {
        const next = input.op === 'startOf' ? source.startOf(unitOf(input.unit)) : source.endOf(unitOf(input.unit))
        return {
          output: next.format('YYYY-MM-DD HH:mm Z'),
          code: `zoned.${input.op}('${input.unit}')`,
          notes: overflow,
        }
      }

      if (input.op === 'diff') {
        const value = dayjs().tz(input.tz).diff(source, unitOf(input.unit))
        return {
          output: `${value} ${input.unit}${Math.abs(value) === 1 ? '' : 's'}`,
          code: `dayjs().tz('${input.tz}').diff(zoned, '${input.unit}')`,
          notes: 'Difference from the input instant to now in the selected zone.',
        }
      }

      const converted = source.tz(input.toTz)
      return {
        output: converted.format('YYYY-MM-DD HH:mm Z'),
        code: `zoned.tz('${input.toTz}')`,
        notes: `Converted from ${input.tz} to ${input.toTz}. Instant ${parts.year}-${parts.month}-${parts.day}.`,
      }
    } catch (error) {
      return {
        output: 'Error',
        code: `dayjs.tz('${input.date} ${input.time}', 'YYYY-MM-DD HH:mm', '${input.tz}')`,
        notes: '',
        error: error instanceof Error ? error.message : 'Unknown error',
      }
    }
  },
}
