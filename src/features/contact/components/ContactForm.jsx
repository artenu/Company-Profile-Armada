import { LoaderCircle, Send } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { company } from '@/content'
import { toMailHref, toTelHref } from '@/lib/contactLinks'
import { sendInquiry } from '../lib/sendInquiry'
import { SentDialog } from './SentDialog'

const INPUT =
  'mt-2 block w-full rounded-xl border border-ink/55 bg-surface px-4 py-3 text-ink transition-colors placeholder:text-ink/40 hover:border-ink/80 focus:border-ink focus-visible:outline-brand-dark'

// Sends the message to the company's inbox through Web3Forms (lib/sendInquiry.js). While
// sending, the button is disabled. On success the form is cleared and a confirmation modal opens
// (SentDialog); on failure the fields are kept, so nothing typed is lost, and a note under the
// button points to the email address and phone number instead. Required fields and the email
// format use the browser's built-in validation.
export function ContactForm({ labels }) {
  const id = useId()
  const dialogRef = useRef(null)
  const submitRef = useRef(null)
  // 'idle' | 'sending' | 'sent' | 'error'
  const [status, setStatus] = useState('idle')
  // Name and email as typed, kept for the confirmation after the form is cleared.
  const [sender, setSender] = useState(null)
  const isSending = status === 'sending'

  // Opened after the render that put the sender's details into the dialog.
  useEffect(() => {
    if (status === 'sent' && !dialogRef.current.open) dialogRef.current.showModal()
  }, [status])

  // The submit button was disabled while sending, so it lost focus and the dialog has nothing to
  // return focus to. Put it back on the button explicitly.
  function handleDialogClose() {
    setStatus('idle')
    submitRef.current.focus()
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (isSending) return
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form))
    setStatus('sending')
    try {
      await sendInquiry(values, labels)
      form.reset()
      setSender({ name: values.name.trim(), email: values.email.trim() })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const fields = [
    { name: 'name', type: 'text', autoComplete: 'name', required: true },
    { name: 'company', type: 'text', autoComplete: 'organization' },
    { name: 'email', type: 'email', autoComplete: 'email', required: true },
    { name: 'phone', type: 'tel', autoComplete: 'tel' },
  ]

  return (
    <form
      onSubmit={handleSubmit}
      aria-labelledby={`${id}-heading`}
      aria-busy={isSending}
      className="rounded-2xl bg-surface p-6 shadow-sm ring-1 ring-ink/5 md:p-8"
    >
      <h2 id={`${id}-heading`} className="text-xl font-semibold">
        {labels.heading}
      </h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name}>
            <label htmlFor={`${id}-${field.name}`} className="text-sm font-semibold">
              {labels[field.name]}
              {field.required && (
                <span className="text-brand-dark">
                  {' '}
                  * <span className="sr-only">({labels.required})</span>
                </span>
              )}
            </label>
            <input
              id={`${id}-${field.name}`}
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              required={field.required}
              className={INPUT}
            />
          </div>
        ))}
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-message`} className="text-sm font-semibold">
            {labels.message}
            <span className="text-brand-dark">
              {' '}
              * <span className="sr-only">({labels.required})</span>
            </span>
          </label>
          <textarea
            id={`${id}-message`}
            name="message"
            rows={5}
            required
            className={`${INPUT} resize-y`}
          />
        </div>
        {/* Honeypot for spam bots: hidden from people and screen readers, skipped by Tab. */}
        <input
          type="checkbox"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          ref={submitRef}
          type="submit"
          disabled={isSending}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-dark px-6 py-3 text-sm font-semibold text-surface transition-colors hover:bg-ink disabled:cursor-wait disabled:opacity-70"
        >
          {isSending ? (
            <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
          ) : (
            <Send aria-hidden="true" className="size-4" />
          )}
          {isSending ? labels.sending : labels.submit}
        </button>
        <p className="text-xs leading-relaxed text-ink/70">{labels.note}</p>
      </div>

      <p role="status" className="mt-4 text-sm empty:hidden">
        {status === 'error' && (
          <>
            {labels.failed}{' '}
            <a href={toMailHref(company.email)} className="font-semibold text-brand-dark underline">
              {company.email}
            </a>{' '}
            {labels.failedOr}{' '}
            <a
              href={toTelHref(company.phone)}
              className="font-semibold whitespace-nowrap text-brand-dark underline"
            >
              {company.phone}
            </a>
            .
          </>
        )}
      </p>

      <SentDialog ref={dialogRef} sender={sender} labels={labels} onClose={handleDialogClose} />
    </form>
  )
}
