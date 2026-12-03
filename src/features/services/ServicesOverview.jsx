import { Container, Heading, PhotoCollage } from '@/components/ui'
import { content, servicesHeaderImages } from '@/content'
import { useLocale } from '@/hooks/useLocale'
import { ServiceCard } from './components/ServiceCard'
import { getServices } from './lib/getServices'

const HEADING_ID = 'services-heading'

// Top of /services: photo strip, page title (the page's h1) and a card per service.
export function ServicesOverview() {
  const locale = useLocale()
  const { overview, labels } = content[locale].services
  const services = getServices(locale)

  return (
    <section aria-labelledby={HEADING_ID} className="pb-16 md:pb-24">
      <PhotoCollage images={servicesHeaderImages} className="h-44 md:h-60 lg:h-72" />
      <Container className="pt-12 md:pt-16">
        <Heading
          as="h1"
          id={HEADING_ID}
          eyebrow={overview.eyebrow}
          title={overview.title}
          intro={overview.intro}
        />
        <div className="mt-10 grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service, index) => (
            <ServiceCard
              key={service.slug}
              service={service}
              labels={labels}
              locale={locale}
              featured={index === 0}
              number={index + 1}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
