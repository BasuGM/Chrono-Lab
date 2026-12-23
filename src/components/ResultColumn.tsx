import { useState } from 'react'
import type { ColumnResult } from '../adapters'
import { TextLink } from './TextLink'
import styles from './ResultColumn.module.css'

interface ResultColumnProps {
  column: ColumnResult
}

export function ResultColumn({ column }: ResultColumnProps) {
  const [copied, setCopied] = useState(false)
  const { adapter, result } = column

  const copy = async () => {
    await navigator.clipboard.writeText(result.code)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1200)
  }

  return (
    <article className={styles.column}>
      <h2 className={styles.name}>
        {adapter.name}
        {adapter.legacy ? <span className={styles.legacy}>Legacy</span> : null}
      </h2>
      <p className={[styles.output, result.error ? styles.error : ''].filter(Boolean).join(' ')}>
        {result.output}
      </p>
      <pre className={styles.code}>{result.code}</pre>
      <TextLink onClick={copy}>{copied ? 'Copied' : 'Copy'}</TextLink>
      {result.notes ? <p className={styles.note}>{result.notes}</p> : null}
      {result.mutationWarning ? <p className={styles.note}>{result.mutationWarning}</p> : null}
    </article>
  )
}
