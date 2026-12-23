import { useParams } from 'react-router'
import { Seo } from '@/components/layout'
import { PageHeader } from '@/features/hero'
import { ArticleDetail, findArticle } from '@/features/news'
import { useLocale } from '@/hooks/useLocale'
import { company } from '@/content'
import { localizePath } from '@/lib/i18n'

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

  const url = `${company.siteUrl}${localizePath(`/news/${article.slug}`, locale)}/`
  // Artikel dari CMS bisa belum punya tanggal; tanggal yang tidak valid dikosongkan.
  const datePublished = /^\d{4}-\d{2}-\d{2}$/.test(article.date) ? article.date : undefined

  return (
    <>
      <Seo
        title={article.title}
        description={article.excerpt}
        image={article.cover.src}
        noIndex={!article.hasBody}
        jsonLd={{
          '@type': 'NewsArticle',
          headline: article.title,
          description: article.excerpt,
          image: `${company.siteUrl}${article.cover.src}`,
          datePublished,
          articleSection: article.category,
          inLanguage: locale,
          url,
          mainEntityOfPage: url,
          author: { '@id': `${company.siteUrl}/#organization` },
          publisher: { '@id': `${company.siteUrl}/#organization` },
        }}
      />
      <ArticleDetail article={article} />
    </>
  )
}
