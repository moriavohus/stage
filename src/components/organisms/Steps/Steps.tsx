import { StepCard } from '@/components/molecules/StepCard/StepCard'
import { steps } from '@/data/content'
import styles from './Steps.module.css'

/** «Stage поможет разобраться» (Figma «04 · Как поможет Stage» 905:3071): заголовок и четыре карточки-шейдера */
export function Steps() {
  return (
    <section className={styles.steps} id="app">
      <div className={styles.head}>
        <h2 className="display display-l">{steps.title}</h2>
        <p className="body">{steps.lead}</p>
      </div>
      <ol className={styles.list}>
        {steps.items.map((label, i) => (
          <StepCard key={label.main} number={i + 1} label={label} />
        ))}
      </ol>
    </section>
  )
}
