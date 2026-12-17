import { EmailForm } from '@/components/molecules/EmailForm/EmailForm'
import { Orb } from '@/components/molecules/Orb/Orb'
import { final } from '@/data/content'
import styles from './Final.module.css'

/** Финал (Figma «07 · Финал» 905:3455): шар-шейдер, «Отправим приглашение» и поле почты */
export function Final() {
  return (
    <section className={styles.final} id="start">
      <Orb />
      <div className={styles.text}>
        <div className={styles.head}>
          <h2 className="display display-l">{final.title}</h2>
          <p className="body">{final.lead}</p>
        </div>
        <EmailForm success={final.success} />
      </div>
    </section>
  )
}
