import { ShaderEffect } from '@figma/expressive-components'
import orb from '@/assets/svg/orb.svg'
import { orbMetal } from '@/lib/shaders'
import styles from './Orb.module.css'

/** Шар финала (Figma «Ellipse 2087324852» 947:27827): эллипс из макета под шейдером Chromatic metal */
export function Orb() {
  return (
    <div className={styles.orb} aria-hidden="true">
      <ShaderEffect shaders={orbMetal} width={253} height={253}>
        <img src={orb} alt="" width={253} height={253} />
      </ShaderEffect>
    </div>
  )
}
