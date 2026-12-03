import { Seo } from '@/components/layout'
import { InsightListing } from '@/features/news'

export function NewsPage() {
  return (
    <>
      <Seo page="news" />
      <InsightListing />
    </>
  )
}
