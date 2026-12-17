import logo from '@/assets/svg/logo.svg'
import styles from './Logo.module.css'

/** Знак STAGE (Figma «Union» 948:36412) — ссылка на начало страницы */
export function Logo() {
  return (
    <a className={styles.logo} href="#top" aria-label="Stage — на главную">
      <img src={logo} alt="" width={96} height={13} />
    </a>
  )
}
