import { ShaderEffect } from '@figma/expressive-components'
import ringOuter from '@/assets/step/ring-outer.png'
import ringInner from '@/assets/step/ring-inner.png'
import axis from '@/assets/step/axis.svg'
import type { StepLabel } from '@/data/content'
import { stepMetal } from '@/lib/shaders'
import styles from './StepCard.module.css'

type StepCardProps = { number: number; label: StepLabel }

/**
 * Карточка шага (Figma 948:44813). Снизу — слой шейдера Chromatic metal 353 × 371:
 * радиальный градиент и цифры под ним дают перламутровую подложку; параметр
 * evolution анимирован. Сверху — карточка 300 × 352: подпись, кольца-шкала и номер.
 */
export function StepCard({ number, label }: StepCardProps) {
  const num = String(number).padStart(2, '0')
  return (
    <li className={styles.step}>
      <div className={styles.glow} aria-hidden="true">
        <ShaderEffect shaders={stepMetal[(number - 1) % stepMetal.length]} width={353} height={371}>
          <div className={styles.glowFill}>
            <span className={`${styles.glowDigit} ${styles.glowDigitA}`}>2</span>
            <span className={`${styles.glowDigit} ${styles.glowDigitB}`}>0</span>
          </div>
        </ShaderEffect>
      </div>
      <div className={styles.card}>
        <p className={styles.label}>
          <span className={styles.labelLead}>{label.lead}</span>
          <span className={label.mainRegular ? styles.labelMainRegular : styles.labelMain}>{label.main}</span>
        </p>
        <img className={styles.ringOuter} src={ringOuter} alt="" width={321} height={324} />
        <img className={styles.ringInner} src={ringInner} alt="" width={213} height={215} />
        <img className={styles.axis} src={axis} alt="" width={83} height={3} />
        <span className={`${styles.number} digit`} aria-label={`Шаг ${number}`}>
          {num}
        </span>
      </div>
    </li>
  )
}
