import { ZoomIn } from 'lucide-react'
import { useRef } from 'react'
import { cn } from '@/lib/cn'
import { DocumentDialog } from './DocumentDialog'

// A thumbnail button that opens the full document (DocumentDialog).
// `image`: { src, width, height }; `labels`: { open, close }
export function ZoomableImage({ image, alt, labels, className, imageClassName }) {
  const dialogRef = useRef(null)

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current.showModal()}
        className={cn('group relative block w-full cursor-zoom-in', className)}
      >
        <img
          src={image.src}
          width={image.width}
          height={image.height}
          alt={alt}
          loading="lazy"
          className={imageClassName}
        />
        <span className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-ink/80 px-3 py-1.5 text-xs font-semibold text-surface opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          <ZoomIn aria-hidden="true" className="size-3.5" />
          {labels.open}
        </span>
      </button>
      <DocumentDialog ref={dialogRef} image={image} alt={alt} closeLabel={labels.close} />
    </>
  )
}
