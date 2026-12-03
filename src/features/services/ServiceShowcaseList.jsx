import { Container, Heading } from '@/components/ui'
import { content } from '@/content'
import { useLocale } from '@/hooks/useLocale'
import { ServiceCard } from './components/ServiceCard'
import { getServices } from './lib/getServices'

const HEADING_ID = 'other-services-heading'

// Compact links to other services on a detail page. Each full gallery lives on its own page.
export function ServiceShowcaseList({ exclude }) {
  const locale = useLocale()
  const { labels } = content[locale].services
  const services = getServices(locale).filter((service) => service.slug !== exclude)

  if (services.length === 0) return null

  return (
    <section aria-labelledby={HEADING_ID} className="border-t border-ink/10 py-16 md:py-24">
      <Container>
        <Heading id={HEADING_ID} title={labels.otherServices} />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard
              key={service.slug}
              service={service}
              labels={labels}
              locale={locale}
              headingAs="h3"
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
