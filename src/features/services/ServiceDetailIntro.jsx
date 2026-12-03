import { Button, Container, Heading } from '@/components/ui'
import { content } from '@/content'
import { useLocale } from '@/hooks/useLocale'
import { localizePath } from '@/lib/i18n'
import { ServiceGallery } from './components/ServiceGallery'

const HEADING_ID = 'service-heading'

// Top of /services/:slug: title (h1), intro and cover photo, then the service's gallery.
// `service`: from findService().
export function ServiceDetailIntro({ service }) {
  const locale = useLocale()
  const { labels } = content[locale].services

  return (
    <section aria-labelledby={HEADING_ID} className="py-12 md:py-16">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Heading
              as="h1"
              id={HEADING_ID}
              eyebrow={labels.detailEyebrow}
              title={service.name}
              intro={service.intro}
            />
            <Button
              to={localizePath('/contact', locale)}
              variant="brand"
              withArrow
              className="mt-8"
            >
              {labels.talkToTeam}
            </Button>
          </div>
          <div className="overflow-hidden rounded-2xl bg-ink/5 shadow-xl">
            <img
              src={service.cover.src}
              width={service.cover.width}
              height={service.cover.height}
              alt={service.cover.alt}
              fetchPriority="high"
              className="aspect-3/2 w-full object-cover"
            />
          </div>
        </div>

        <ServiceGallery
          photos={service.gallery}
          labels={{
            region: labels.galleryLabel.replace('{name}', service.name),
            goTo: labels.goTo,
          }}
          className="mt-14 md:mt-20"
        />
      </Container>
    </section>
  )
}
