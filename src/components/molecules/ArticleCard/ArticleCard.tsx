import type { Article } from '@/data/content'
import styles from './ArticleCard.module.css'

/** Карточка статьи (Figma 947:29225): фото 440 × 520, через 20 рубрика и заголовок */
export function ArticleCard({ article }: { article: Article }) {
  return (
    <li className={styles.card}>
      <a className={styles.link} href="#articles">
        <span className={styles.photo}>
          <img src={article.image.src} alt={article.image.alt} loading="lazy" decoding="async" />
        </span>
        <span className={styles.text}>
          <span className="note muted">{article.tag}</span>
          <span className="lead">{article.title}</span>
        </span>
      </a>
    </li>
  )
}
