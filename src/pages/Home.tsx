import { Button } from '../components/Button'
import { TextLink } from '../components/TextLink'
import styles from './Home.module.css'

const TEASERS = [
  {
    to: '/playground',
    title: 'Playground',
    body: 'Run the same input across date libraries.',
  },
  {
    to: '/bundle',
    title: 'Bundle',
    body: 'Compare tree-shaken size for typical work.',
  },
  {
    to: '/wizard',
    title: 'Wizard',
    body: 'Answer a few questions and get a ranked pick.',
  },
]

export function Home() {
  return (
    <>
      <section className={styles.hero}>
        <h1 className={styles.title}>ChronoLab</h1>
        <p className={styles.subtitle}>Compare JavaScript date libraries on the same input.</p>
        <div className={styles.actions}>
          <Button to="/playground" wide>
            Open Playground
          </Button>
          <Button to="/wizard" variant="secondary" wide>
            Start Wizard
          </Button>
        </div>
      </section>
      <section className={styles.teasers}>
        {TEASERS.map((teaser) => (
          <article key={teaser.to} className={styles.teaser}>
            <h2 className={styles.teaserTitle}>{teaser.title}</h2>
            <p className={styles.teaserBody}>{teaser.body}</p>
            <TextLink to={teaser.to}>Open</TextLink>
          </article>
        ))}
      </section>
    </>
  )
}
