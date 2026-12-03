import { Container } from '@/components/ui'
import { contactBanner, content } from '@/content'
import { useLocale } from '@/hooks/useLocale'

const HEADING_ID = 'contact-heading'

// Top of /contact: the page title over the banner. The banner is already dark on its left, where
// the text sits, and is anchored right so the crew and trucks stay in view. On narrow screens the
// text lands on the photo itself, so a scrim keeps it readable there.
export function ContactHeader() {
  const locale = useLocale()
  const { eyebrow, title, intro } = content[locale].contactPage

  return (
    <section aria-labelledby={HEADING_ID} className="relative isolate bg-ink text-surface">
      <img
        src={contactBanner.src}
        width={contactBanner.width}
        height={contactBanner.height}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 -z-20 size-full object-cover object-right"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-ink/90 via-ink/60 to-ink/20 lg:from-ink/80 lg:via-ink/30 lg:to-transparent"
      />
      <Container className="py-20 md:py-28 lg:py-32">
        <div className="max-w-md">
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
