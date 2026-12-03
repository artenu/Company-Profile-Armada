import { Container, Heading, Section } from '@/components/ui'
import { content } from '@/content'
import { useLocale } from '@/hooks/useLocale'
import { localizePath } from '@/lib/i18n'
import { FeaturedArticle } from './components/FeaturedArticle'
import { NewsCard } from './components/NewsCard'
import { getInsightListing } from './lib/getNews'

const HEADING_ID = 'insight-heading'
const LIST_HEADING_ID = 'insight-list-heading'

// /news: page title, the lead story, then every other article.
export function InsightListing() {
  const locale = useLocale()
  const labels = content[locale].insightPage
  const { featured, rest } = getInsightListing(locale)
  const articleHref = (slug) => localizePath(`/news/${slug}`, locale)

  return (
    <>
      <section aria-labelledby={HEADING_ID} className="pt-12 pb-16 md:pt-16 md:pb-24">
        <Container>
          <Heading as="h1" id={HEADING_ID} title={labels.title} intro={labels.intro} />
          {featured && (
            <div className="mt-10">
              <FeaturedArticle
                article={featured}
                href={articleHref(featured.slug)}
                labels={labels}
              />
            </div>
          )}
        </Container>
      </section>

      {rest.length > 0 && (
        <Section tone="muted" aria-labelledby={LIST_HEADING_ID}>
          <Container>
            <Heading id={LIST_HEADING_ID} title={labels.listTitle} />
            <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((article) => (
                <li key={article.slug}>
                  <NewsCard
                    article={article}
                    href={articleHref(article.slug)}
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
