import { Container, Heading } from '@/components/ui'
import { content, networkMap } from '@/content'
import { useLocale } from '@/hooks/useLocale'
import { getLocations } from './lib/getNetwork'

const HEADING_ID = 'network-page-heading'
const LOCATIONS_HEADING_ID = 'network-locations-heading'

// Top of /network: page title (h1), the map, and one card per location. Each card carries the
// same number as its pin on the map, so the two read together.
export function NetworkOverview() {
  const locale = useLocale()
  const { page, locationsHeading, mapAlt } = content[locale].network
  const locations = getLocations(locale)

  return (
    <section aria-labelledby={HEADING_ID} className="py-12 md:py-16">
      <Container>
        <Heading
          as="h1"
          id={HEADING_ID}
          eyebrow={page.eyebrow}
          title={page.title}
          intro={page.intro}
        />

        <div className="mt-10 rounded-3xl bg-ink/5 p-3 sm:p-6 lg:p-8">
          {/* The map's own background is white, so the card blends into it seamlessly. */}
          <div className="overflow-hidden rounded-2xl bg-white p-2 sm:p-6">
            <img
              src={networkMap.src}
              width={networkMap.width}
              height={networkMap.height}
              alt={mapAlt}
              fetchPriority="high"
              className="h-auto w-full"
            />
          </div>

          <h2 id={LOCATIONS_HEADING_ID} className="sr-only">
            {locationsHeading}
          </h2>
          <ul
            aria-labelledby={LOCATIONS_HEADING_ID}
            className="mt-3 grid gap-3 sm:mt-4 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3"
          >
            {locations.map((location) => (
              <li key={location.id} className="rounded-2xl bg-surface p-5">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-dark text-xs font-bold text-surface"
                  >
                    {location.number}
                  </span>
                  <h3 className="font-bold">{location.region}</h3>
                </div>
                <ul className="mt-3 space-y-1.5 text-sm text-ink/70">
                  {location.sites.map((site) => (
                    <li key={site} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand"
                      />
                      <span>{site}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
