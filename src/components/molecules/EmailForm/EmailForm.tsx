import { useState, type FormEvent } from 'react'
import arrow from '@/assets/icons/arrow.svg'
import { subscribe } from '@/lib/subscribe'
import styles from './EmailForm.module.css'

type Status = { state: 'idle' } | { state: 'sending' } | { state: 'done' } | { state: 'error'; message: string }

/**
 * Поле почты в чёрной капсуле со стрелкой (Figma «Email Container» 948:47589).
 * После отправки — спасибо, при ошибке — текст ошибки под капсулой.
 */
export function EmailForm({ success }: { success: string }) {
  const [status, setStatus] = useState<Status>({ state: 'idle' })

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const email = String(new FormData(e.currentTarget).get('email') ?? '').trim()
    setStatus({ state: 'sending' })
    const result = await subscribe(email)
    setStatus(result.ok ? { state: 'done' } : { state: 'error', message: result.message })
  }

  if (status.state === 'done') {
    return (
      <p className={`${styles.message} body`} role="status">
        {success}
      </p>
    )
  }

  return (
    <div className={styles.wrap}>
      <form className={styles.form} onSubmit={onSubmit} noValidate={false}>
        <label className={styles.visuallyHidden} htmlFor="subscribe-email">
          Email
        </label>
        <input
          id="subscribe-email"
          className={styles.input}
          type="email"
          name="email"
          placeholder="mail"
          autoComplete="email"
          inputMode="email"
          required
          aria-invalid={status.state === 'error' || undefined}
          aria-describedby={status.state === 'error' ? 'subscribe-error' : undefined}
        />
        <button className={styles.submit} type="submit" aria-label="Отправить" disabled={status.state === 'sending'}>
          <img src={arrow} alt="" width={24} height={24} />
        </button>
      </form>
      {status.state === 'error' && (
        <p id="subscribe-error" className={`${styles.message} ${styles.error} note`} role="alert">
          {status.message}
        </p>
      )}
    </div>
  )
}
