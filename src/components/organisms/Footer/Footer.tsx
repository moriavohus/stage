import { footer } from '@/data/content'
import styles from './Footer.module.css'

/** Подвал (Figma 905:3460): три колонки ссылок, предупреждение справа, копирайт */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.columns}>
        {footer.columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="body medium">{col.title}</h2>
            <ul>
              {col.links.map((link) => (
                <li key={link} className="body muted">
                  {link}
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <p className={`${styles.note} note muted`}>{footer.note}</p>
      </div>
      <p className="caption muted">{footer.copyright}</p>
    </footer>
  )
}
