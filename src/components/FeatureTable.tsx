import { RECOMMENDED_LIBRARY_ID, libraries } from '../data/libraries'
import type { LibraryMeta } from '../types'
import styles from './FeatureTable.module.css'

interface FeatureTableProps {
  query: string
}

function cell(value: boolean | string): string {
  if (typeof value === 'boolean') return value ? 'Yes' : 'No'
  return value
}

function matches(library: LibraryMeta, query: string): boolean {
  if (!query) return true
  const haystack = [
    library.name,
    library.style,
    library.timezone,
    library.calendars,
    library.typescript,
    library.status,
    library.legacy ? 'legacy' : '',
  ]
    .join(' ')
    .toLowerCase()
  return haystack.includes(query.toLowerCase())
}

export function FeatureTable({ query }: FeatureTableProps) {
  const rows = libraries.filter((library) => matches(library, query))

  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Library</th>
            <th>Style</th>
            <th>Immutable</th>
            <th>Tree-shake</th>
            <th>Time zone</th>
            <th>Calendars</th>
            <th>TypeScript</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((library) => (
            <tr
              key={library.id}
              className={library.id === RECOMMENDED_LIBRARY_ID ? styles.recommended : undefined}
            >
              <td className={styles.name}>
                {library.name}
                {library.legacy ? <span className={styles.legacy}>Legacy</span> : null}
              </td>
              <td>{library.style}</td>
              <td>{cell(library.immutable)}</td>
              <td>{cell(library.treeShakeable)}</td>
              <td>{library.timezone}</td>
              <td>{library.calendars}</td>
              <td>{library.typescript}</td>
              <td>{library.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
