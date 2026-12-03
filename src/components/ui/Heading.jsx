import { cn } from '@/lib/cn'

const ALIGNMENTS = {
  start: { wrapper: '', eyebrow: '' },
  center: { wrapper: 'mx-auto text-center', eyebrow: 'justify-center' },
}

// Section heading, h2 by default; `as="h1"` for a page title, `as="h3"` when nested.
// Pass `id` so the parent section can use aria-labelledby.
// The red bar before the eyebrow repeats the hero accent, so every section reads as one system.
export function Heading({ as: Tag = 'h2', id, eyebrow, title, intro, align = 'start', className }) {
  const styles = ALIGNMENTS[align]

  return (
    <div className={cn('max-w-3xl', styles.wrapper, className)}>
      {eyebrow && (
        <p
          className={cn(
            'flex items-center gap-3 text-xs font-bold tracking-widest text-brand-dark uppercase',
            styles.eyebrow,
          )}
        >
          <span aria-hidden="true" className="h-0.5 w-8 bg-brand" />
          {eyebrow}
        </p>
      )}
      <Tag
        id={id}
        className={cn(
          'text-3xl leading-tight font-semibold tracking-tight md:text-4xl',
          Tag === 'h1' && 'text-4xl md:text-5xl',
          eyebrow && 'mt-4',
        )}
      >
        {title}
      </Tag>
      {intro && <p className="mt-4 leading-relaxed text-ink/70 md:text-lg">{intro}</p>}
    </div>
  )
}
