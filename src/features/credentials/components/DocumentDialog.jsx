import { X } from 'lucide-react'

// Full-size document in a native modal <dialog>: focus trapping, Escape to close and focus return
// come for free. The caller owns `ref` and opens it with ref.current.showModal().
// `image`: { src, width, height }
export function DocumentDialog({ ref, image, alt, closeLabel }) {
  // Backdrop click is a mouse convenience; Escape and the close button are the accessible paths.
  function closeOnBackdrop(event) {
    if (event.target === ref.current) ref.current.close()
  }

  return (
    <dialog
      ref={ref}
      aria-label={alt}
      onClick={closeOnBackdrop}
      className="m-auto w-full max-w-5xl bg-transparent p-4 focus-ring-light backdrop:bg-ink/85"
    >
      <div className="relative mx-auto w-fit">
        <img
          src={image.src}
          width={image.width}
          height={image.height}
          alt={alt}
          loading="lazy"
          className="mx-auto h-auto max-h-dialog w-auto max-w-full rounded-lg bg-white object-contain"
        />
        <button
          type="button"
          onClick={() => ref.current.close()}
          className="absolute top-3 right-3 flex size-11 items-center justify-center rounded-full bg-ink text-surface hover:bg-ink/80"
        >
          <X aria-hidden="true" className="size-5" />
          <span className="sr-only">{closeLabel}</span>
        </button>
      </div>
    </dialog>
  )
}
