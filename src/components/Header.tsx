import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import styles from './Header.module.css'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/playground', label: 'Playground' },
  { to: '/compare', label: 'Compare' },
  { to: '/bundle', label: 'Bundle' },
  { to: '/wizard', label: 'Wizard' },
]

export function Header() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const solid = !isHome || scrolled || open

  return (
    <header className={[styles.header, solid ? styles.solid : styles.clear].join(' ')}>
      <div className={styles.inner}>
        <NavLink to="/" className={styles.wordmark} onClick={() => setOpen(false)}>
          ChronoLab
        </NavLink>
        <nav className={styles.nav} aria-label="Primary">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                [styles.navLink, isActive ? styles.active : ''].filter(Boolean).join(' ')
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <button
          type="button"
          className={styles.menu}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      {open ? (
        <nav id="mobile-nav" className={styles.mobile} aria-label="Mobile">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                [styles.mobileLink, isActive ? styles.active : ''].filter(Boolean).join(' ')
              }
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      ) : null}
    </header>
  )
}
