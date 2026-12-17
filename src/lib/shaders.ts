// Шейдеры из макета с параметрами — по одному объекту на модуль, на уровне
// модуля, чтобы React не перезапускал эффект при каждой отрисовке.
import type { Shader } from '@figma/expressive-components'
import * as chromaticMetal from '@/lib/custom-effects/CodeComponentId_ae26e86a8b9a3945cbfc8e3b6b43b7e3446e1fbc_8339'
import { keyframedShader } from '@/lib/keyframedShader'

const metal = (params: Record<string, unknown>): Shader => ({
  setup: chromaticMetal.setup,
  render: chromaticMetal.render,
  manifest: chromaticMetal.manifest,
  params,
})

/* шар финала (947:27827): Chromatic metal, evolution 0 → 14 → 0 за 12 с */
export const orbMetal: Shader[] = [
  keyframedShader(
    metal({
      evolution: 0,
      chromeGradient: {
        stops: [
          { position: 0, color: { r: 1, g: 0.5607843399047852, b: 1, a: 1 } },
          { position: 0.4663461446762085, color: { r: 1, g: 0.5607843399047852, b: 1, a: 1 } },
          { position: 0.5192307829856873, color: { r: 1, g: 0.8192412853240967, b: 0.8093637228012085, a: 1 } },
          { position: 0.629807710647583, color: { r: 0.9843137264251709, g: 0.8901960849761963, b: 0.9607843160629272, a: 1 } },
          { position: 0.8028846383094788, color: { r: 1, g: 0.5411764979362488, b: 0.0235294122248888, a: 1 } },
        ],
      },
      blurStrength: 6.5,
      phase: 0,
      gradientOffset: 0,
      noiseScale: 54,
      chromaSepR: 0,
      heightIntensity: 117,
      roughness: 0,
      noiseAngle: 86,
      stretch: 200,
      gradientRepeats: 1,
    }),
    'evolution',
    [
      { at: 0, value: 0 },
      { at: 5995.479, value: 14 },
      { at: 11990.957, value: 0 },
    ],
    12000,
    [0.5, 0, 0.5, 1],
  ),
]

/* карточка шага (948:44814): Chromatic metal, evolution 0 → 14 → 0 за 12 с, как у жемчужин.
   Карточки сдвинуты по циклу на четверть (3 с), чтобы переливы не шли в такт. */
const stepParams = {
  evolution: 0,
  chromeGradient: {
    stops: [
      { position: 0.5288461446762085, color: { r: 0.9254902005195618, g: 0.9403921365737915, b: 1, a: 1 } },
      { position: 0.5625, color: { r: 0.7764706015586853, g: 1, b: 0.9403921365737915, a: 1 } },
      { position: 1, color: { r: 0.4084266126155853, g: 0.3983999490737915, b: 1, a: 1 } },
    ],
  },
  blurStrength: 7.5,
  phase: 0,
  gradientOffset: 0,
  noiseScale: 50,
  chromaSepR: 10,
  heightIntensity: 100,
  roughness: 0,
  noiseAngle: 46,
  stretch: 200,
  gradientRepeats: 2,
}

const STEP_PERIOD = 12000
const STEP_COUNT = 4

export const stepMetal: Shader[][] = Array.from({ length: STEP_COUNT }, (_, i) => [
  keyframedShader(
    metal(stepParams),
    'evolution',
    [
      { at: 0, value: 0 },
      { at: 5995.479, value: 14 },
      { at: 11990.957, value: 0 },
    ],
    STEP_PERIOD,
    [0.5, 0, 0.5, 1],
    (i * STEP_PERIOD) / STEP_COUNT,
  ),
])
