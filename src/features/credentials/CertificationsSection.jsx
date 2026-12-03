import { Container, ContinuousCarousel, Heading, Section } from '@/components/ui'
import { certifications, content } from '@/content'
import { useLocale } from '@/hooks/useLocale'
import { CertificateCard } from './components/CertificateCard'

const HEADING_ID = 'certifications-heading'

// Used on Home and on /credential, as an h2 in both. On /credential the page title above already
// says "Credentials", so the page passes `showEyebrow={false}` to avoid repeating it.
export function CertificationsSection({ showEyebrow = true }) {
  const locale = useLocale()
  const { certifications: labels, viewer } = content[locale].credentials

  return (
    <Section tone="muted" aria-labelledby={HEADING_ID}>
      <Container>
        <Heading
          id={HEADING_ID}
          eyebrow={showEyebrow ? labels.eyebrow : undefined}
          title={labels.title}
          intro={labels.intro}
          align="center"
        />
        <ContinuousCarousel
          label={labels.carouselLabel}
          labels={{
            goTo: labels.goToSlide,
            previous: labels.previousSlide,
            next: labels.nextSlide,
            pause: labels.pauseSlide,
            resume: labels.resumeSlide,
          }}
          itemClassName="basis-17/20 sm:basis-1/2 lg:basis-1/3"
          className="mt-10"
        >
          {certifications.map((item) => (
            <CertificateCard
              key={item.id}
              item={item}
              title={labels.names[item.id]}
              holderLabel={labels.holderLabel}
              viewer={viewer}
            />
          ))}
        </ContinuousCarousel>
      </Container>
    </Section>
  )
}
