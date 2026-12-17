import type { ReactNode } from 'react'
import styles from './Button.module.css'

type ButtonProps = {
  href: string
  children: ReactNode
  /** filled — чёрная капсула (Figma «Кнопка · …»), text — текстовая ссылка рядом с ней */
  variant?: 'filled' | 'text'
}

export function Button({ href, children, variant = 'filled' }: ButtonProps) {
  return (
    <a className={`${styles.button} ${styles[variant]} medium`} href={href}>
      {children}
    </a>
  )
}
