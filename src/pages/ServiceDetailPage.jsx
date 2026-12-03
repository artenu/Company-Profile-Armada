import { useParams } from 'react-router'
import { Seo } from '@/components/layout'
import { PageHeader } from '@/features/hero'
import { ServiceDetailIntro, ServiceShowcaseList, findService } from '@/features/services'
import { useLocale } from '@/hooks/useLocale'

export function ServiceDetailPage() {
  const { slug } = useParams()
  const locale = useLocale()
  const service = findService(locale, slug)

  if (!service) {
    return (
      <>
        <Seo page="notFound" noIndex />
        <PageHeader page="notFound" />
      </>
    )
  }

  return (
    <>
      <Seo title={service.name} description={service.summary} image={service.cover.src} />
      <ServiceDetailIntro service={service} />
      <ServiceShowcaseList exclude={service.slug} />
    </>
  )
}
