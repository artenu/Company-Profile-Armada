import { Button, Container, Heading, Section } from '@/components/ui'
import { content, networkMap } from '@/content'
import { useLocale } from '@/hooks/useLocale'
import { localizePath } from '@/lib/i18n'
import { LocationList } from './components/LocationList'
import { getLocations } from './lib/getNetwork'

const HEADING_ID = 'network-heading'

export function NetworkSection() {
  const locale = useLocale()
  const { network } = content[locale].home
  const { locationsHeading, mapAlt } = content[locale].network

  return (
    <Section tone="muted" aria-labelledby={HEADING_ID}>
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Heading id={HEADING_ID} eyebrow={network.eyebrow} title={network.title} />
          <p className="mt-6 max-w-lg leading-relaxed text-ink/70">{network.body}</p>
          <div className="mt-8 border-t border-ink/10 pt-8">
            <LocationList heading={locationsHeading} locations={getLocations(locale)} />
          </div>
          <Button to={localizePath('/network', locale)} variant="brand" withArrow className="mt-10">
            {network.cta}
          </Button>
        </div>

        {/* The map's own background is white, so the card blends into it seamlessly. */}
        <div className="group overflow-hidden rounded-2xl bg-white p-4 shadow-xl ring-1 ring-ink/5 hover:shadow-2xl motion-safe:transition motion-safe:duration-300 motion-safe:hover:-translate-y-1 sm:p-6">
          <img
            src={networkMap.src}
            width={networkMap.width}
            height={networkMap.height}
            alt={mapAlt}
            loading="lazy"
            className="h-auto w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-102"
          />
        </div>
      </Container>
    </Section>
  )
}
