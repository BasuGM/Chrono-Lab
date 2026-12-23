import { useMemo, useState } from 'react'
import { libraries } from '../data/libraries'
import {
  BUNDLE_OPS,
  BUNDLE_PRESETS,
  TEMPORAL_POLYFILL_KB,
  estimateSize,
  type BundleOp,
} from '../data/bundleSizes'
import styles from './Bundle.module.css'

export function Bundle() {
  const [ops, setOps] = useState<BundleOp[]>(BUNDLE_PRESETS[0].ops)

  const rows = useMemo(() => {
    return libraries.map((library) => ({
      ...library,
      size: estimateSize(library.id, ops),
    }))
  }, [ops])

  const max = Math.max(...rows.map((row) => row.size), 1)

  const toggle = (op: BundleOp) => {
    setOps((current) =>
      current.includes(op) ? current.filter((item) => item !== op) : [...current, op],
    )
  }

  return (
    <div className="page">
      <h1 className={styles.title}>Bundle</h1>
      <p className={styles.lead}>Precomputed gzip estimates for tree-shaken builds.</p>
      <div className={styles.presets}>
        {BUNDLE_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className={styles.preset}
            onClick={() => setOps(preset.ops)}
          >
            {preset.label}
          </button>
        ))}
      </div>
      <div className={styles.checks}>
        {BUNDLE_OPS.map((op) => (
          <label key={op.id} className={styles.check}>
            <input
              type="checkbox"
              checked={ops.includes(op.id)}
              onChange={() => toggle(op.id)}
            />
            {op.label}
          </label>
        ))}
      </div>
      <ul className={styles.chart}>
        {rows.map((row) => (
          <li key={row.id} className={styles.row}>
            <span className={styles.name}>
              {row.name}
              {row.legacy ? <span className={styles.legacy}>Legacy</span> : null}
            </span>
            <span className={styles.track}>
              <span className={styles.bar} style={{ width: `${(row.size / max) * 100}%` }} />
            </span>
            <span className={styles.size}>{row.size.toFixed(1)} kB</span>
          </li>
        ))}
      </ul>
      <p className={styles.note}>
        Temporal native cost is near zero. A polyfill adds about {TEMPORAL_POLYFILL_KB} kB.
      </p>
    </div>
  )
}
