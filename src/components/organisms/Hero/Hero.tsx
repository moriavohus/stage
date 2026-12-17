import { Button } from '@/components/atoms/Button/Button'
import { hero_ } from '@/data/content'
import styles from './Hero.module.css'

/** Обложка (Figma «01 · Обложка» 899:6065): слева заголовок, лид и две кнопки, справа фото */
export function Hero() {
  return (
    <section className={styles.hero} id="top">
      <div className={styles.text}>
        <h1 className="display display-xl">{hero_.title}</h1>
        <p className="body">{hero_.lead}</p>
        <div className={styles.actions}>
          <Button href={hero_.primary.href}>{hero_.primary.label}</Button>
          <Button href={hero_.secondary.href} variant="text">
            {hero_.secondary.label}
          </Button>
        </div>
      </div>
      <img className={styles.photo} src={hero_.image.src} alt={hero_.image.alt} fetchPriority="high" />
    </section>
  )
}
