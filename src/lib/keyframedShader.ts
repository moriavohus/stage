// Анимация параметра шейдера по ключевым кадрам Figma.
// Модули шейдеров в lib/custom-effects — дословный экспорт из Figma, их не правим.
// Обёртка подставляет в params значение параметра на текущий момент таймлайна
// (frame.time) и включает непрерывную отрисовку (manifest.isAnimated).
import type { CustomEffectState, Shader } from '@figma/expressive-components'

export type Keyframe = { at: number; value: number } // at — мс от начала таймлайна

// cubic-bezier(x1, y1, x2, y2): y по x методом Ньютона с бисекцией
function bezier(x1: number, y1: number, x2: number, y2: number) {
  const coord = (t: number, a: number, b: number) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3
  return (x: number) => {
    let lo = 0
    let hi = 1
    let t = x
    for (let i = 0; i < 20; i++) {
      const cx = coord(t, x1, x2)
      if (Math.abs(cx - x) < 1e-5) break
      if (cx < x) lo = t
      else hi = t
      t = (lo + hi) / 2
    }
    return coord(t, y1, y2)
  }
}

export function keyframedShader(
  shader: Shader,
  param: string,
  keyframes: Keyframe[],
  durationMs: number,
  easing: [number, number, number, number],
  offsetMs = 0, // сдвиг по таймлайну: одинаковые шейдеры переливаются не в такт
): Shader {
  const ease = bezier(...easing)
  const valueAt = (time: number) => {
    const t = (time + offsetMs) % durationMs
    for (let i = 0; i < keyframes.length - 1; i++) {
      const a = keyframes[i]
      const b = keyframes[i + 1]
      if (t <= b.at) return a.value + (b.value - a.value) * ease((t - a.at) / (b.at - a.at))
    }
    return keyframes[keyframes.length - 1].value
  }
  const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return {
    ...shader,
    manifest: { ...shader.manifest!, isAnimated: !reduceMotion },
    render(device: GPUDevice, frame: CustomEffectState) {
      const base = frame.params
      frame.params = { ...base, [param]: valueAt(reduceMotion ? 0 : frame.time) }
      shader.render(device, frame)
      frame.params = base
    },
  }
}
