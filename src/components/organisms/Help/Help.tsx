import { Button } from '@/components/atoms/Button/Button'
import { helpBlock } from '@/data/content'
import styles from './Help.module.css'

/** «С этим можно что-то сделать» (Figma «03 · Помощь есть» 899:6097): фото во всю ширину, текст по центру под ним */
export function Help() {
  return (
    <section className={styles.help} id="help">
      <img className={styles.photo} src={helpBlock.image.src} alt={helpBlock.image.alt} loading="lazy" decoding="async" />
      <div className={styles.text}>
        <h2 className="display display-l">{helpBlock.title}</h2>
        <p className="body">{helpBlock.lead}</p>
        <Button href={helpBlock.button.href}>{helpBlock.button.label}</Button>
      </div>
    </section>
  )
}
