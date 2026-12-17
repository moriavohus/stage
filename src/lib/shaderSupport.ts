// Есть ли в браузере всё, что нужно ShaderEffect: WebGPU и HTML-in-Canvas
// (та же проверка, что в рантайме @figma/expressive-components). Флаг ставится
// на <html data-shaders="on|off">, по нему CSS показывает запасной вид.
export function detectShaderSupport(): boolean {
  if (typeof navigator === 'undefined' || !('gpu' in navigator)) return false
  const queue = (globalThis as { GPUQueue?: { prototype: object } }).GPUQueue
  if (!queue) return false
  return 'drawElementImageToTexture' in queue.prototype || 'copyElementImageToTexture' in queue.prototype
}
