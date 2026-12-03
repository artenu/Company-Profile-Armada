import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { Container, Heading, Section } from '@/components/ui'
import { content } from '@/content'
import { useLocale } from '@/hooks/useLocale'
import { formatDate } from '@/lib/format'
import { localizePath } from '@/lib/i18n'
import { ArticleBody } from './components/ArticleBody'
import { NewsCard } from './components/NewsCard'
import { getRelatedArticles } from './lib/getNews'

const RELATED_HEADING_ID = 'related-heading'
const RELATED_LIMIT = 3

// /news/:slug. `article`: from findArticle(). The date line is left out while the article's
// date is still a placeholder (formatDate returns null for anything that is not ISO).
export function ArticleDetail({ article }) {
  const locale = useLocale()
  const labels = content[locale].insightPage
  const { intlLocale } = content[locale].meta
  const published = formatDate(article.date, intlLocale)
  const related = getRelatedArticles(article.slug, locale, RELATED_LIMIT)

  return (
    <>
      <article className="py-12 md:py-16">
        <Container className="max-w-3xl">
          <Link
            to={localizePath('/news', locale)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-dark hover:underline"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            {labels.backToList}
          </Link>
          <p className="mt-8">
            <span className="rounded-full bg-brand-dark/10 px-3 py-1 text-xs font-bold text-brand-dark">
              {article.category}
            </span>
          </p>
          <h1 className="mt-5 text-3xl leading-tight font-semibold tracking-tight md:text-4xl">
            {article.title}
          </h1>
          {published && (
            <p className="mt-4 text-sm text-ink/70">
              {labels.publishedOn} <time dateTime={article.date}>{published}</time>
            </p>
          )}
          <div className="mt-8 overflow-hidden rounded-2xl bg-ink/5">
            <img
              src={article.cover.src}
              width={article.cover.width}
              height={article.cover.height}
              alt=""
              fetchPriority="high"
              className="aspect-video w-full object-cover"
            />
          </div>
          <p className="mt-8 text-lg leading-relaxed font-medium">{article.excerpt}</p>
          {/* Until an article's full text is written, the page shows its excerpt and says so. */}
          {!article.hasBody && (
            <p className="mt-6 border-l-2 border-brand pl-4 text-sm text-ink/70">
              {labels.pendingNote}
            </p>
          )}
          {article.hasBody && <ArticleBody blocks={article.body} />}
        </Container>
      </article>

      {related.length > 0 && (
        <Section tone="muted" aria-labelledby={RELATED_HEADING_ID}>
          <Container>
            <Heading id={RELATED_HEADING_ID} title={labels.moreTitle} />
            <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <NewsCard
                    article={item}
                    href={localizePath(`/news/${item.slug}`, locale)}
                    readMoreLabel={labels.readMore}
                  />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}
    </>
  )
}
