import { useParams } from 'react-router'
import { Seo } from '@/components/layout'
import { PageHeader } from '@/features/hero'
import { ArticleDetail, findArticle } from '@/features/news'
import { useLocale } from '@/hooks/useLocale'

export function NewsDetailPage() {
  const { slug } = useParams()
  const locale = useLocale()
  const article = findArticle(slug, locale)

  if (!article) {
    return (
      <>
        <Seo page="notFound" noIndex />
        <PageHeader page="notFound" />
      </>
    )
  }

  return (
    <>
      <Seo
        title={article.title}
        description={article.excerpt}
        image={article.cover.src}
        noIndex={!article.hasBody}
      />
      <ArticleDetail article={article} />
    </>
  )
}
