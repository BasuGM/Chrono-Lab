import {
  LOCALES,
  OPERATIONS,
  TIMEZONES,
  UNITS,
  needsAmount,
  needsTargetTz,
  needsUnit,
} from '../data/options'
import type { Operation, PlaygroundInput, TimeUnit } from '../types'
import { Button } from './Button'
import styles from './ControlBar.module.css'
import { Field, SelectInput, TextInput } from './Field'

interface ControlBarProps {
  value: PlaygroundInput
  onChange: (next: PlaygroundInput) => void
  onRun: () => void
}

export function ControlBar({ value, onChange, onRun }: ControlBarProps) {
  const set = <K extends keyof PlaygroundInput>(key: K, next: PlaygroundInput[K]) => {
    onChange({ ...value, [key]: next })
  }

  return (
    <form
      className={styles.bar}
      onSubmit={(event) => {
        event.preventDefault()
        onRun()
      }}
    >
      <Field label="Date">
        <TextInput
          type="text"
          inputMode="numeric"
          placeholder="YYYY-MM-DD"
          value={value.date}
          onChange={(event) => set('date', event.target.value)}
        />
      </Field>
      <Field label="Time">
        <TextInput
          type="text"
          inputMode="numeric"
          placeholder="HH:mm"
          value={value.time}
          onChange={(event) => set('time', event.target.value)}
        />
      </Field>
      <Field label="Time zone">
        <SelectInput value={value.tz} onChange={(event) => set('tz', event.target.value)}>
          {TIMEZONES.includes(value.tz) ? null : <option value={value.tz}>{value.tz}</option>}
          {TIMEZONES.map((tz) => (
            <option key={tz} value={tz}>
              {tz}
            </option>
          ))}
        </SelectInput>
      </Field>
      <Field label="Locale">
        <SelectInput value={value.locale} onChange={(event) => set('locale', event.target.value)}>
          {LOCALES.map((locale) => (
            <option key={locale.id} value={locale.id}>
              {locale.label}
            </option>
          ))}
        </SelectInput>
      </Field>
      <Field label="Operation">
        <SelectInput
          value={value.op}
          onChange={(event) => set('op', event.target.value as Operation)}
        >
          {OPERATIONS.map((op) => (
            <option key={op.id} value={op.id}>
              {op.label}
            </option>
          ))}
        </SelectInput>
      </Field>
      {needsAmount(value.op) ? (
        <Field label="Amount">
          <TextInput
            type="number"
            value={value.amount}
            onChange={(event) => set('amount', Number(event.target.value))}
          />
        </Field>
      ) : null}
      {needsUnit(value.op) ? (
        <Field label="Unit">
          <SelectInput
            value={value.unit}
            onChange={(event) => set('unit', event.target.value as TimeUnit)}
          >
            {UNITS.map((unit) => (
              <option key={unit.id} value={unit.id}>
                {unit.label}
              </option>
            ))}
          </SelectInput>
        </Field>
      ) : null}
      {needsTargetTz(value.op) ? (
        <Field label="Target zone">
          <SelectInput value={value.toTz} onChange={(event) => set('toTz', event.target.value)}>
            {TIMEZONES.map((tz) => (
              <option key={tz} value={tz}>
                {tz}
              </option>
            ))}
          </SelectInput>
        </Field>
      ) : null}
      <div className={styles.run}>
        <Button type="submit">Run</Button>
      </div>
    </form>
  )
}
