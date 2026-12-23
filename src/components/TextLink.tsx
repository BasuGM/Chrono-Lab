import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import styles from './TextLink.module.css'

interface TextLinkProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  to?: string
  children: ReactNode
}

export function TextLink({ to, children, className, type = 'button', ...props }: TextLinkProps) {
  const classes = [styles.link, className ?? ''].filter(Boolean).join(' ')

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}
