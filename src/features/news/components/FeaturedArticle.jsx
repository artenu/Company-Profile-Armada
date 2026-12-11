import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import { cn } from '@/lib/cn'

// Wide card for the lead story: photo on the left, text and a button on the right.
// The button's link is stretched over the card, as in NewsCard. As there, an article without its
// full text yet (`hasBody` false) is shown as a summary with no button and no hover effects.
export function FeaturedArticle({ article, href, labels }) {
  const { hasBody } = article

  return (
    <article
      className={cn(
        'group relative grid overflow-hidden rounded-2xl border border-ink/10 bg-surface lg:grid-cols-2',
        hasBody && 'transition-shadow duration-300 hover:shadow-xl',
      )}
    >
      <div className="overflow-hidden bg-ink/5">
        <img
          src={article.cover.src}
          width={article.cover.width}
          height={article.cover.height}
          alt=""
          fetchPriority="high"
          className={cn(
            'aspect-video size-full object-cover lg:aspect-auto',
            hasBody && 'transition-transform duration-500 ease-out group-hover:scale-105',
          )}
        />
      </div>
      <div className="flex flex-col gap-5 p-6 md:p-10">
        <p className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span className="rounded-full bg-brand-dark px-3 py-1 text-surface">
            {labels.featuredLabel}
          </span>
          <span className="rounded-full bg-brand-dark/10 px-3 py-1 text-brand-dark">
            {article.category}
          </span>
        </p>
        <h2 className="mt-5 text-2xl leading-tight font-semibold tracking-tight md:text-3xl">
          {article.title}
        </h2>
        <p className="mt-5 leading-relaxed text-ink/70">{article.excerpt}</p>
        {hasBody && (
          <Link
            to={href}
            className="mt-8 inline-flex items-center gap-1 self-start rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-surface transition-colors group-hover:bg-ink/85 after:absolute after:inset-0 lg:mt-auto"
          >
            {labels.readMore}
            <span className="sr-only">: {article.title}</span>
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
