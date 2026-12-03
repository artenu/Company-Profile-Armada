import { Button, Container, ContinuousCarousel, Heading, Section } from '@/components/ui'
import { content } from '@/content'
import { news } from '@/content/news'
import { useLocale } from '@/hooks/useLocale'
import { localizePath } from '@/lib/i18n'
import { NewsCard } from './components/NewsCard'
import { getLatestNews, localizeArticle } from './lib/getNews'

const HEADING_ID = 'latest-news-heading'

export function LatestNewsSection() {
  const locale = useLocale()
  const { insight } = content[locale].home
  const articles = getLatestNews(news, news.length).map((item) => localizeArticle(item, locale))

  return (
    <Section aria-labelledby={HEADING_ID}>
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Heading
            id={HEADING_ID}
            eyebrow={insight.eyebrow}
            title={insight.title}
            intro={insight.intro}
          />
          <Button
            to={localizePath('/news', locale)}
            variant="outline"
            withArrow
            className="shrink-0 self-start md:self-auto"
          >
            {insight.viewAll}
          </Button>
        </div>
        <ContinuousCarousel
          label={insight.carouselLabel}
          labels={{
            goTo: insight.goToSlide,
            previous: insight.previousSlide,
            next: insight.nextSlide,
            pause: insight.pauseSlide,
            resume: insight.resumeSlide,
          }}
          itemClassName="basis-17/20 sm:basis-1/2 lg:basis-1/3"
          className="mt-10"
        >
          {articles.map((article) => (
            <NewsCard
              key={article.slug}
              article={article}
              href={localizePath(`/news/${article.slug}`, locale)}
              readMoreLabel={insight.readMore}
              animateImage
            />
          ))}
        </ContinuousCarousel>
      </Container>
    </Section>
  )
}
