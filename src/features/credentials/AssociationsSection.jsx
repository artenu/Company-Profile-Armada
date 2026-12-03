import { Carousel, Container, Heading, Section } from '@/components/ui'
import { associations, content } from '@/content'
import { useLocale } from '@/hooks/useLocale'

const HEADING_ID = 'associations-heading'

export function AssociationsSection() {
  const locale = useLocale()
  const { associations: labels } = content[locale].credentials

  return (
    <Section aria-labelledby={HEADING_ID}>
      <Container>
        <Heading
          id={HEADING_ID}
          eyebrow={labels.eyebrow}
          title={labels.title}
          intro={labels.intro}
          align="center"
        />
        <Carousel
          label={labels.carouselLabel}
          labels={{
            goTo: labels.goToSlide,
            previous: labels.previousSlide,
            next: labels.nextSlide,
          }}
          itemClassName="basis-17/20 sm:basis-1/2 lg:basis-1/3"
          className="mt-10"
          showArrows
          centerWhenFits
        >
          {associations.map((item) => (
            <div
              key={item.id}
              className="flex h-full w-full flex-col items-center rounded-2xl border border-ink/10 p-8 text-center transition duration-300 hover:border-ink/20 hover:shadow-lg"
            >
              {/* Fixed-height frame so logos of different proportions line up. The logos are
                  JPEGs on white; multiply blends that white into the card background. */}
              <div className="flex h-28 w-full items-center justify-center">
                <img
                  src={item.logo.src}
                  width={item.logo.width}
                  height={item.logo.height}
                  alt={labels.logoAlt[item.id]}
                  loading="lazy"
                  className="max-h-full w-auto max-w-48 object-contain mix-blend-multiply"
                />
              </div>
              <ul className="mt-6 w-full space-y-1 border-t border-ink/10 pt-6 text-xs font-semibold tracking-wide text-ink/70 uppercase">
                {item.members.map((member) => (
                  <li key={member}>{member}</li>
                ))}
              </ul>
            </div>
          ))}
        </Carousel>
      </Container>
    </Section>
  )
}
