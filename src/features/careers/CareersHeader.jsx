import { Container } from '@/components/ui'
import { careersBanner, content } from '@/content'
import { useLocale } from '@/hooks/useLocale'

const HEADING_ID = 'careers-heading'

// Top of /careers: the page title over the port team photo, darkened on the left where the text
// sits (same layout as the /contact header). On narrow screens a stronger scrim keeps it readable.
export function CareersHeader() {
  const locale = useLocale()
  const { eyebrow, title, intro, imageAlt } = content[locale].careers.header

  return (
    <section aria-labelledby={HEADING_ID} className="relative isolate bg-ink text-surface">
      <img
        src={careersBanner.src}
        width={careersBanner.width}
        height={careersBanner.height}
        alt={imageAlt}
        fetchPriority="high"
        className="absolute inset-0 -z-20 size-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-ink/90 via-ink/70 to-ink/30 lg:from-ink/85 lg:via-ink/50 lg:to-transparent"
      />
      <Container className="py-20 md:py-28 lg:py-32">
        <div className="max-w-xl">
          <p className="flex items-center gap-3 text-xs font-bold tracking-widest text-surface/80 uppercase">
            <span aria-hidden="true" className="h-0.5 w-8 bg-brand" />
            {eyebrow}
          </p>
          <h1
            id={HEADING_ID}
            className="mt-4 text-4xl leading-tight font-semibold tracking-tight md:text-5xl"
          >
            {title}
          </h1>
          <p className="mt-4 leading-relaxed text-surface/85 md:text-lg">{intro}</p>
        </div>
      </Container>
    </section>
  )
}
