import { Button, Container, Section } from '@/components/ui'
import { content, serviceImages } from '@/content'
import { useLocale } from '@/hooks/useLocale'
import { localizePath } from '@/lib/i18n'
import { ServiceMosaic } from './components/ServiceMosaic'

const HEADING_ID = 'about-summary-heading'

export function AboutSummarySection() {
  const locale = useLocale()
  const { home, services } = content[locale]
  const tiles = services.items.map((item) => ({ ...item, image: serviceImages[item.slug] }))

  return (
    <Section aria-labelledby={HEADING_ID}>
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <ServiceMosaic items={tiles} locale={locale} className="lg:col-span-7" />

        <div className="border-l-2 border-brand pl-6 md:pl-10 lg:col-span-5">
          <h2
            id={HEADING_ID}
            className="flex items-center gap-3 text-xs font-bold tracking-widest text-brand-dark uppercase"
          >
            <span aria-hidden="true" className="h-0.5 w-8 bg-brand" />
            {home.about.eyebrow}
          </h2>
          <p className="mt-6 leading-relaxed text-ink/70">
            <strong className="font-semibold">ARMADA</strong> {home.about.body}
          </p>
          <Button to={localizePath('/about', locale)} variant="brand" withArrow className="mt-10">
            {home.about.cta}
          </Button>
        </div>
      </Container>
    </Section>
  )
}
