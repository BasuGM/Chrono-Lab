import { useMemo, useState } from 'react'
import { runComparison } from '../adapters'
import { EdgeChips } from '../components/EdgeChips'
import { FeatureTable } from '../components/FeatureTable'
import { Field, TextInput } from '../components/Field'
import { ResultGrid } from '../components/ResultGrid'
import { DEFAULT_INPUT } from '../data/options'
import type { PlaygroundInput } from '../types'
import styles from './Compare.module.css'

const LAB_DEFAULT: PlaygroundInput = {
  ...DEFAULT_INPUT,
  date: '2026-03-08',
  time: '02:30',
  tz: 'America/New_York',
  op: 'format',
}

export function Compare() {
  const [query, setQuery] = useState('')
  const [lab, setLab] = useState<PlaygroundInput>(LAB_DEFAULT)
  const columns = useMemo(() => runComparison(lab), [lab])

  return (
    <div className="page">
      <h1 className={styles.title}>Compare</h1>
      <p className={styles.lead}>Filter the feature matrix, then run an edge case below.</p>
      <div className={styles.filter}>
        <Field label="Filter">
          <TextInput
            value={query}
            placeholder="Library, status, time zone"
            onChange={(event) => setQuery(event.target.value)}
          />
        </Field>
      </div>
      <FeatureTable query={query} />
      <section className={styles.lab}>
        <h2 className={styles.labTitle}>Edge-case Lab</h2>
        <EdgeChips onSelect={(partial) => setLab((current) => ({ ...current, ...partial }))} />
        <ResultGrid columns={columns} />
      </section>
    </div>
  )
}
