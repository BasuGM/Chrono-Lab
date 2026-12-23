import { DateTime } from 'luxon'
import type { DateAdapter, PlaygroundInput, TimeUnit } from '../types'
import { splitInput } from './shared'

function makeDate(input: PlaygroundInput): DateTime {
  const { year, month, day, hour, minute } = splitInput(input)
  return DateTime.fromObject(
    { year, month, day, hour, minute },
    { zone: input.tz, locale: input.locale },
  )
}

function durationOf(unit: TimeUnit, amount: number) {
  return { [`${unit}s`]: amount }
}

export const luxonAdapter: DateAdapter = {
  id: 'luxon',
  name: 'Luxon',
  run(input) {
    const source = makeDate(input)

    if (!source.isValid) {
      return {
        output: 'Invalid DateTime',
        code: `DateTime.fromObject({ year, month, day, hour, minute }, { zone: '${input.tz}' })`,
        notes: source.invalidExplanation ?? 'Luxon rejected this input.',
        error: source.invalidReason ?? 'Invalid DateTime',
      }
    }

    try {
      if (input.op === 'parse') {
        const parsed = DateTime.fromFormat(`${input.date} ${input.time}`, 'yyyy-MM-dd HH:mm', {
          zone: input.tz,
          locale: input.locale,
        })
        if (!parsed.isValid) {
          return {
            output: 'Invalid DateTime',
            code: `DateTime.fromFormat('${input.date} ${input.time}', 'yyyy-MM-dd HH:mm', { zone: '${input.tz}' })`,
            notes: parsed.invalidExplanation ?? 'Luxon could not parse this value.',
            error: parsed.invalidReason ?? 'Invalid DateTime',
          }
        }
        return {
          output: parsed.toFormat('yyyy-MM-dd HH:mm ZZZZ'),
          code: `DateTime.fromFormat('${input.date} ${input.time}', 'yyyy-MM-dd HH:mm', { zone: '${input.tz}' })`,
          notes: 'Parsed with an explicit format in the selected zone.',
        }
      }

      if (input.op === 'format') {
        return {
          output: source.toLocaleString(DateTime.DATETIME_MED),
          code: `DateTime.fromObject({...}, { zone: '${input.tz}', locale: '${input.locale}' }).toLocaleString(DateTime.DATETIME_MED)`,
          notes: `Locale ${input.locale}, zone ${input.tz}.`,
        }
      }

      if (input.op === 'add' || input.op === 'subtract') {
        const next =
          input.op === 'add'
            ? source.plus(durationOf(input.unit, input.amount))
            : source.minus(durationOf(input.unit, input.amount))
        return {
          output: next.toFormat('yyyy-MM-dd HH:mm ZZZZ'),
          code: `zoned.${input.op === 'add' ? 'plus' : 'minus'}({ ${input.unit}s: ${input.amount} })`,
          notes: 'Luxon DateTime values are immutable.',
        }
      }

      if (input.op === 'startOf' || input.op === 'endOf') {
        const next = input.op === 'startOf' ? source.startOf(input.unit) : source.endOf(input.unit)
        return {
          output: next.toFormat('yyyy-MM-dd HH:mm ZZZZ'),
          code: `zoned.${input.op}('${input.unit}')`,
          notes: '',
        }
      }

      if (input.op === 'diff') {
        const value = Math.trunc(DateTime.now().setZone(input.tz).diff(source, input.unit).as(input.unit))
        return {
          output: `${value} ${input.unit}${Math.abs(value) === 1 ? '' : 's'}`,
          code: `DateTime.now().setZone('${input.tz}').diff(zoned, '${input.unit}').as('${input.unit}')`,
          notes: 'Difference from the input instant to now in the selected zone.',
        }
      }

      const converted = source.setZone(input.toTz)
      return {
        output: converted.toFormat('yyyy-MM-dd HH:mm ZZZZ'),
        code: `zoned.setZone('${input.toTz}')`,
        notes: `Converted from ${input.tz} to ${input.toTz}.`,
      }
    } catch (error) {
      return {
        output: 'Error',
        code: `DateTime.fromObject(..., { zone: '${input.tz}' })`,
        notes: '',
        error: error instanceof Error ? error.message : 'Unknown error',
      }
    }
  },
}
