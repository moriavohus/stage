import { useRef } from 'react'
import { ArticleCard } from '@/components/molecules/ArticleCard/ArticleCard'
import { articles } from '@/data/content'
import styles from './Articles.module.css'

/** «Почитать» (Figma «06 · Статьи» 905:3436): заголовок, стрелки и лента карточек с прокруткой */
export function Articles() {
  const list = useRef<HTMLUListElement>(null)
  const scroll = (dir: -1 | 1) => {
    const el = list.current
    if (!el) return
    const card = el.querySelector('li')
    const step = card ? card.getBoundingClientRect().width + 12 : el.clientWidth
    el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  return (
    <section className={styles.articles} id="articles">
      <div className={styles.head}>
        <div className={styles.title}>
          <h2 className="display display-m">{articles.title}</h2>
          <p className="body muted">{articles.lead}</p>
        </div>
        <div className={styles.arrows}>
          <button type="button" className={`${styles.arrow} medium`} aria-label={articles.prev} onClick={() => scroll(-1)}>
            ←
          </button>
          <button type="button" className={`${styles.arrow} medium`} aria-label={articles.next} onClick={() => scroll(1)}>
            →
          </button>
        </div>
      </div>
      <ul className={styles.list} ref={list}>
        {articles.items.map((article, i) => (
          <ArticleCard key={i} article={article} />
        ))}
      </ul>
    </section>
  )
}
