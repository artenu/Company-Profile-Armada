import { cn } from '@/lib/cn'

// Decorative strip of slanted photo panels at the top of the Services page.
// Each panel is skewed and its photo counter-skewed (and scaled up to cover the corners),
// so the photos stay upright while the seams run diagonally. The row overhangs both sides
// so the outer panels' slanted edges are cut off by the frame. Fewer panels appear on narrow
// screens so each subject stays recognizable.
// `images`: [{ id, src, width, height }]
// `className` sets the height (and anything else) of the strip.
export function PhotoCollage({ images, className }) {
  return (
    <div aria-hidden="true" className={cn('relative overflow-hidden bg-ink', className)}>
      <div className="-mx-8 flex h-full gap-1 sm:-mx-12">
        {images.map((image, index) => (
          <div
            key={image.id}
            className={cn(
              'group relative min-w-0 flex-1 -skew-x-12 overflow-hidden bg-ink',
              index === 2 && 'hidden sm:block',
              index > 2 && 'hidden lg:block',
            )}
          >
            <img
              src={image.src}
              width={image.width}
              height={image.height}
              alt=""
              fetchPriority={index === 0 ? 'high' : undefined}
              className="absolute inset-0 size-full scale-125 skew-x-12 object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-132"
            />
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink/25 via-transparent to-ink/5" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-brand" />
    </div>
  )
}
