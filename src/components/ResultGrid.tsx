import type { ColumnResult } from '../adapters'
import { ResultColumn } from './ResultColumn'
import styles from './ResultGrid.module.css'

interface ResultGridProps {
  columns: ColumnResult[]
}

export function ResultGrid({ columns }: ResultGridProps) {
  return (
    <div className={styles.grid}>
      {columns.map((column) => (
        <ResultColumn key={column.adapter.id} column={column} />
      ))}
    </div>
  )
}
