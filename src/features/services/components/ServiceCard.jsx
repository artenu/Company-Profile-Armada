import { Button } from '@/components/ui'
import { cn } from '@/lib/cn'
import { localizePath } from '@/lib/i18n'

// `service`: one item from getServices(); the photo is decorative because the name follows it.
export function ServiceCard({
  service,
  labels,
  locale,
  headingAs: HeadingTag = 'h2',
  featured = false,
  number,
}) {
  return (
    <article
      className={cn(
        'group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-surface hover:border-brand/30 hover:shadow-xl motion-safe:transition motion-safe:duration-300 motion-safe:hover:-translate-y-1',
        featured && 'sm:col-span-2 sm:grid sm:grid-cols-2',
      )}
    >
      <div className="relative overflow-hidden bg-ink/5">
        <img
          src={service.card.src}
          width={service.card.width}
          height={service.card.height}
          alt=""
          loading="lazy"
          className={cn(
            'aspect-3/2 w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-104',
            featured && 'sm:aspect-auto sm:h-full sm:min-h-80',
          )}
        />
        {number && (
          <span
            aria-hidden="true"
            className="absolute top-4 left-4 rounded-md bg-surface/95 px-2.5 py-1 text-xs font-bold tracking-wider text-brand-dark shadow-sm"
          >
            {String(number).padStart(2, '0')}
          </span>
        )}
      </div>
      <div className={cn('flex flex-1 flex-col p-5', featured && 'sm:justify-center sm:p-8')}>
        <HeadingTag className={cn('text-lg font-bold', featured && 'sm:text-2xl')}>
          {service.name}
        </HeadingTag>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink/70">{service.summary}</p>
        <div className="mt-auto pt-5">
          <Button
            to={localizePath(`/services/${service.slug}`, locale)}
            variant={featured ? 'brand' : 'outline'}
            withArrow
          >
            {labels.learnMore}
            <span className="sr-only">: {service.name}</span>
          </Button>
        </div>
      </div>
    </article>
  )
}
