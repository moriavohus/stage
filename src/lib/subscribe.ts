// Отправка почты в список ожидания через Netlify Forms: POST на сам сайт
// с form-name = "subscribe". Netlify находит форму по скрытой копии в
// index.html; заявки видны в панели сайта → Forms.

export type SubscribeResult = { ok: true } | { ok: false; message: string }

export async function subscribe(email: string): Promise<SubscribeResult> {
  try {
    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ 'form-name': 'subscribe', email }).toString(),
    })
    if (res.ok) return { ok: true }
    return { ok: false, message: 'Не получилось отправить. Попробуй ещё раз.' }
  } catch {
    return { ok: false, message: 'Нет связи с сервером. Попробуй ещё раз чуть позже.' }
  }
}
