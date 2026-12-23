import { EDGE_CASES } from '../data/edgeCases'
import type { PlaygroundInput } from '../types'
import styles from './EdgeChips.module.css'

interface EdgeChipsProps {
  onSelect: (input: Partial<PlaygroundInput>) => void
}

export function EdgeChips({ onSelect }: EdgeChipsProps) {
  return (
    <div className={styles.row}>
      {EDGE_CASES.map((chip) => (
        <button
          key={chip.id}
          type="button"
          className={styles.chip}
          onClick={() => onSelect(chip.input)}
        >
          {chip.label}
        </button>
      ))}
    </div>
  )
}
