import { CircleCheck } from 'lucide-react'
import { useId } from 'react'

// Confirmation after the contact form was sent, in a native modal <dialog>: focus moves into it
// and Escape closes it; `onClose` returns focus to the form. The caller owns `ref` and opens it
// with ref.current.showModal(). `sender`: { name, email } as typed in the form.
// `labels`: content/<locale>/contactPage.js → form
export function SentDialog({ ref, sender, labels, onClose }) {
  const id = useId()

  // Backdrop click is a mouse convenience; Escape and the button are the accessible paths.
  function closeOnBackdrop(event) {
    if (event.target === ref.current) ref.current.close()
  }

  const body = labels.sent
    .replace('{name}', () => sender?.name ?? '')
    .replace('{email}', () => sender?.email ?? '')

  return (
    <dialog
      ref={ref}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-body`}
      onClick={closeOnBackdrop}
      onClose={onClose}
      className="m-auto w-full max-w-md rounded-2xl bg-surface p-8 text-center text-ink shadow-2xl backdrop:bg-ink/60 motion-safe:open:animate-dialog-in"
    >
      <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-brand-dark/10 text-brand-dark">
        <CircleCheck aria-hidden="true" className="size-9" />
      </span>
      <h2 id={`${id}-title`} className="mt-5 text-2xl font-semibold">
        {labels.sentTitle}
      </h2>
      <p id={`${id}-body`} className="mt-3 leading-relaxed text-ink/75">
        {body}
      </p>
      <button
        type="button"
        onClick={() => ref.current.close()}
        className="mt-7 inline-flex w-full items-center justify-center rounded-xl bg-brand-dark px-6 py-3 text-sm font-semibold text-surface transition-colors hover:bg-ink"
      >
        {labels.close}
      </button>
    </dialog>
  )
}
