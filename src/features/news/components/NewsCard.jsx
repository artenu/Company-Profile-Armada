import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import { cn } from '@/lib/cn'

// `article`: one article already flattened to a single language (see lib/getNews.js).
// The "read more" link is stretched over the whole card (after:inset-0), so the card is one
// click target while screen readers still hear a single, descriptive link.
// An article without its full text yet (`hasBody` false) is a plain summary: no link, and no
// hover effects that would suggest the card can be opened.
export function NewsCard({ article, href, readMoreLabel, animateImage = false }) {
  const { cover, category, title, excerpt, hasBody } = article

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-surface',
        hasBody &&
          'hover:shadow-xl motion-safe:transition motion-safe:duration-300 motion-safe:hover:-translate-y-1',
      )}
    >
      <div className="overflow-hidden">
        <img
          src={cover.src}
          width={cover.width}
          height={cover.height}
          alt=""
          loading="lazy"
          className={cn(
            'aspect-video w-full object-cover',
            hasBody &&
              'motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-105',
            animateImage &&
              !hasBody &&
              'motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-103',
          )}
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="self-start rounded-full bg-brand-dark/10 px-3 py-1 text-xs font-bold text-brand-dark">
          {category}
        </p>
        <h3 className="mt-4 line-clamp-3 text-lg leading-snug font-bold">{title}</h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink/70">{excerpt}</p>
        {hasBody && (
          <Link
            to={href}
            className="mt-auto inline-flex items-center gap-1 self-start pt-6 text-sm font-bold text-brand-dark group-hover:underline after:absolute after:inset-0"
          >
            {readMoreLabel}
            <span className="sr-only">: {title}</span>
            <ChevronRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        )}
      </div>
    </article>
  )
}
