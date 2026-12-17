import { symptoms } from '@/data/content'
import styles from './Symptoms.module.css'

/** «Узнаёшь себя?» (Figma 913:14762): заголовок, вводка и ряд капсул с иконками */
export function Symptoms() {
  return (
    <section className={styles.symptoms} id="symptoms">
      <div className={styles.head}>
        <h2 className="display display-l">{symptoms.title}</h2>
        <p className="body">{symptoms.lead}</p>
      </div>
      <ul className={styles.list}>
        {symptoms.items.map((item) => (
          <li key={item.label}>
            <a className={`${styles.chip} medium`} href="#help">
              <span className={`${styles.icon} ${styles[item.fit]}`} aria-hidden="true">
                <img src={item.icon} alt="" />
              </span>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
