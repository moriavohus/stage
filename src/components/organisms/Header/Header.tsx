import { useState } from 'react'
import { Logo } from '@/components/atoms/Logo/Logo'
import { Button } from '@/components/atoms/Button/Button'
import { download, nav } from '@/data/content'
import styles from './Header.module.css'

/** Навигация (Figma 899:6039): знак слева, разделы по центру, «Скачать» справа. На телефоне разделы — под кнопкой-меню. */
export function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className={styles.header}>
      <Logo />
      <nav className={styles.nav} data-open={open || undefined} aria-label="Разделы">
        <ul>
          {nav.map((item) => (
            <li key={item.href}>
              <a className="medium" href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className={styles.actions}>
        <Button href={download.href}>{download.label}</Button>
        <button
          className={styles.toggle}
          type="button"
          aria-expanded={open}
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
        </button>
      </div>
    </header>
  )
}
