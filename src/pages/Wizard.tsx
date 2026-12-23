import { useMemo, useState } from 'react'
import { Button } from '../components/Button'
import { libraries } from '../data/libraries'
import { rankLibraries, WIZARD_QUESTIONS, type WizardAnswers } from '../data/wizard'
import { playgroundPath } from '../lib/urlState'
import styles from './Wizard.module.css'

export function Wizard() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<WizardAnswers>({})
  const done = step >= WIZARD_QUESTIONS.length
  const question = WIZARD_QUESTIONS[step]
  const ranked = useMemo(() => rankLibraries(answers), [answers])
  const progress = done ? 1 : step / WIZARD_QUESTIONS.length

  const choose = (optionId: string) => {
    if (!question) return
    setAnswers((current) => ({ ...current, [question.id]: optionId }))
    setStep((current) => current + 1)
  }

  return (
    <div className={styles.page}>
      <div className={styles.progress} aria-hidden="true">
        <span className={styles.progressFill} style={{ width: `${progress * 100}%` }} />
      </div>
      {done ? (
        <section className={styles.stage}>
          <h1 className={styles.question}>Ranked recommendation</h1>
          <ol className={styles.rank}>
            {ranked.map((item, index) => {
              const library = libraries.find((entry) => entry.id === item.id)
              return (
                <li key={item.id} className={styles.rankItem}>
                  <span className={styles.rankName}>
                    {index + 1}. {library?.name ?? item.id}
                  </span>
                  {library?.legacy ? <span className={styles.legacy}>Legacy</span> : null}
                </li>
              )
            })}
          </ol>
          <div className={styles.actions}>
            <Button
              to={playgroundPath(
                answers.timezone === 'none'
                  ? { op: 'format' }
                  : { op: 'convertTz', tz: 'America/New_York', toTz: 'UTC' },
              )}
              wide
            >
              Open Playground
            </Button>
            <Button to="/compare" variant="secondary" wide>
              Compare libraries
            </Button>
          </div>
        </section>
      ) : (
        <section className={styles.stage}>
          <h1 className={styles.question}>{question.prompt}</h1>
          <div className={styles.options}>
            {question.options.map((option) => (
              <button
                key={option.id}
                type="button"
                className={styles.option}
                onClick={() => choose(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
