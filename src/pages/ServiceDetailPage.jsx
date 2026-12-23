import { useParams } from 'react-router'
import { Seo } from '@/components/layout'
import { PageHeader } from '@/features/hero'
import { ServiceDetailIntro, ServiceShowcaseList, findService } from '@/features/services'
import { useLocale } from '@/hooks/useLocale'
import { company } from '@/content'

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
      <Seo
        title={service.name}
        description={service.summary}
        image={service.cover.src}
        jsonLd={{
          '@type': 'Service',
          name: service.name,
          serviceType: service.name,
          description: `${service.summary} ${service.intro}`,
          image: `${company.siteUrl}${service.cover.src}`,
          provider: { '@id': `${company.siteUrl}/#organization` },
          areaServed: { '@type': 'Country', name: 'Indonesia' },
        }}
      />
      <ServiceDetailIntro service={service} />
      <ServiceShowcaseList exclude={service.slug} />
    </>
  )
}
