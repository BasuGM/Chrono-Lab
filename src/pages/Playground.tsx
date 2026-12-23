import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { runComparison } from '../adapters'
import { localNowParts } from '../adapters/shared'
import { ControlBar } from '../components/ControlBar'
import { EdgeChips } from '../components/EdgeChips'
import { ResultGrid } from '../components/ResultGrid'
import { TextLink } from '../components/TextLink'
import { DEFAULT_INPUT } from '../data/options'
import { inputFromSearch, searchFromInput } from '../lib/urlState'
import type { PlaygroundInput } from '../types'
import styles from './Playground.module.css'

function fallbackInput(): PlaygroundInput {
  return { ...DEFAULT_INPUT, ...localNowParts() }
}

export function Playground() {
  const [params, setParams] = useSearchParams()
  const [fallback] = useState(fallbackInput)
  const draft = inputFromSearch(params, fallback)
  const [ran, setRan] = useState<PlaygroundInput>(draft)
  const [shareLabel, setShareLabel] = useState('Share')
  const query = params.toString()

  useEffect(() => {
    if (!query) {
      setParams(searchFromInput(fallback), { replace: true })
    }
  }, [fallback, query, setParams])

  const columns = useMemo(() => runComparison(ran), [ran])

  const write = (next: PlaygroundInput) => {
    setParams(searchFromInput(next), { replace: true })
  }

  const share = async () => {
    await navigator.clipboard.writeText(window.location.href)
    setShareLabel('Copied')
    window.setTimeout(() => setShareLabel('Share'), 1200)
  }

  return (
    <div className={`page ${styles.page}`}>
      <div className={styles.heading}>
        <h1 className={styles.title}>Playground</h1>
        <TextLink onClick={share}>{shareLabel}</TextLink>
      </div>
      <ControlBar value={draft} onChange={write} onRun={() => setRan(draft)} />
      <EdgeChips
        onSelect={(partial) => {
          const next = { ...draft, ...partial }
          write(next)
          setRan(next)
        }}
      />
      <ResultGrid columns={columns} />
    </div>
  )
}
