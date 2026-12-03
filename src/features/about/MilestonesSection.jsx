import { Container, Heading, Section } from '@/components/ui'
import { content, milestoneImages } from '@/content'
import { useLocale } from '@/hooks/useLocale'
import { cn } from '@/lib/cn'
import { ABOUT_SECTION_IDS } from './sectionIds'

const HEADING_ID = 'milestones-heading'

// A vertical timeline. From md up the line runs down the middle, each milestone has a dot on it,
// and photo and text swap sides on every other row, both hugging the line. On phones the line
// and dots move to the left edge and everything stacks.
export function MilestonesSection() {
  const locale = useLocale()
  const { milestones } = content[locale].about

  return (
    <Section
      id={ABOUT_SECTION_IDS.milestones}
      tone="muted"
      aria-labelledby={HEADING_ID}
      className="scroll-mt-20"
    >
      <Container>
        <Heading
          id={HEADING_ID}
          eyebrow={milestones.eyebrow}
          title={milestones.title}
          align="center"
        />
        <ol className="relative mt-14 space-y-12 before:absolute before:inset-y-0 before:left-2 before:w-0.5 before:bg-linear-to-b before:from-brand before:via-brand/40 before:to-ink/15 md:mt-16 md:space-y-16 md:before:left-1/2 md:before:-translate-x-1/2">
          {milestones.items.map((item, index) => {
            const image = milestoneImages[item.id]
            const photoOnRight = index % 2 === 1
            return (
              <li
                key={item.id}
                className="group relative grid items-center gap-5 pl-10 md:grid-cols-2 md:gap-20 md:pl-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-1 left-2 size-4 -translate-x-1/2 rounded-full bg-brand shadow-sm ring-4 ring-surface motion-safe:transition motion-safe:duration-300 motion-safe:group-hover:scale-125 motion-safe:group-hover:shadow-lg md:top-1/2 md:left-1/2 md:-translate-y-1/2"
                />

                {/* Same maximum height for every photo, never enlarged past its own size, and
                    never cropped: the year is printed across each photo. */}
                <div
                  className={cn(
                    'flex',
                    photoOnRight ? 'md:order-2 md:justify-start' : 'md:justify-end',
                  )}
                >
                  <div className="overflow-hidden rounded-2xl bg-ink/5 shadow-lg ring-1 ring-ink/5 motion-safe:transition motion-safe:duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:shadow-xl">
                    <img
                      src={image.src}
                      width={image.width}
                      height={image.height}
                      alt={item.alt}
                      loading="lazy"
                      className="block h-auto max-h-72 w-auto max-w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-102"
                    />
                  </div>
                </div>

                <div className={cn(photoOnRight && 'md:text-right')}>
                  <p>
                    <time
                      dateTime={item.year}
                      className="inline-block rounded-full bg-brand-dark px-3 py-1 text-xs font-bold tracking-widest text-surface"
                    >
                      {item.year}
                    </time>
                  </p>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight transition-colors duration-200 group-hover:text-brand-dark md:text-2xl">
                    {item.title}
                  </h3>
                  <p
                    className={cn(
                      'mt-2 max-w-md leading-relaxed text-ink/70',
                      photoOnRight && 'md:ml-auto',
                    )}
                  >
                    {item.body}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      </Container>
    </Section>
  )
}
