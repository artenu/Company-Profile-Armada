import { ZoomIn } from 'lucide-react'
import { useRef } from 'react'
import { DocumentDialog } from './DocumentDialog'

export function CertificateCard({ item, title, holderLabel, viewer }) {
  const dialogRef = useRef(null)

  return (
    <article className="h-full w-full rounded-2xl bg-surface shadow-sm ring-1 ring-ink/5 transition-shadow duration-300 hover:shadow-xl">
      <button
        type="button"
        onClick={() => dialogRef.current.showModal()}
        className="group block h-full w-full cursor-zoom-in rounded-2xl p-4 text-center"
      >
        <span className="sr-only">{viewer.open}: </span>
        <span className="relative block aspect-4/3 overflow-hidden rounded-xl bg-white">
          <img
            src={item.image.src}
            width={item.image.width}
            height={item.image.height}
            alt=""
            loading="lazy"
            className="size-full object-contain motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-105"
          />
          <span
            aria-hidden="true"
            className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-ink/80 px-3 py-1.5 text-xs font-semibold text-surface opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <ZoomIn aria-hidden="true" className="size-3.5" />
            {viewer.open}
          </span>
        </span>
        <span className="mt-4 block text-sm">
          <span className="block font-bold">{title}</span>
          <span className="block text-ink/70">
            {holderLabel}: {item.holder}
          </span>
        </span>
      </button>
      <DocumentDialog ref={dialogRef} image={item.image} alt={title} closeLabel={viewer.close} />
    </article>
  )
}
