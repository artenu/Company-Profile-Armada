import { Seo } from '@/components/layout'
import { PageHeader } from '@/features/hero'

export function NotFoundPage() {
  return (
    <>
      <Seo page="notFound" noIndex />
      <PageHeader page="notFound" />
    </>
  )
}
