import { BriefcaseBusiness } from 'lucide-react'
import { Button, Container, Section } from '@/components/ui'
import { content } from '@/content'
import { useLocale } from '@/hooks/useLocale'
import { localizePath } from '@/lib/i18n'
import { OpeningCard } from './OpeningCard'
import { useOpenings } from './useOpenings'

const HEADING_ID = 'open-positions-heading'

// Lists the openings HR published in ASS. With none, says plainly that no positions are open
// (content/<locale>/careers.js → openings) and offers the contact page for questions.
export function OpenPositions() {
  const locale = useLocale()
  const { eyebrow, title, body, contactPrompt, contactCta, list } = content[locale].careers.openings
  const openings = useOpenings()

  if (openings.length > 0) {
    return (
      <Section aria-labelledby={HEADING_ID}>
        <Container>
          <p className="flex items-center gap-3 text-xs font-bold tracking-widest text-brand-dark uppercase">
            <span aria-hidden="true" className="h-0.5 w-8 bg-brand" />
            {eyebrow}
          </p>
          <h2 id={HEADING_ID} className="mt-3 text-2xl font-semibold md:text-3xl">
            {list.title}
          </h2>
          <ul className="mt-8 grid gap-6 lg:grid-cols-2">
            {openings.map((opening) => (
              <OpeningCard key={opening.id} opening={opening} locale={locale} text={list} />
            ))}
          </ul>
        </Container>
      </Section>
    )
  }

  return (
    <Section aria-labelledby={HEADING_ID}>
      <Container>
        <div className="rounded-3xl border border-ink/10 p-8 md:p-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-start">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-ink/5">
              <BriefcaseBusiness aria-hidden="true" className="size-7 text-brand-dark" />
            </span>
            <div className="max-w-2xl">
              <p className="flex items-center gap-3 text-xs font-bold tracking-widest text-brand-dark uppercase">
                <span aria-hidden="true" className="h-0.5 w-8 bg-brand" />
                {eyebrow}
              </p>
              <h2 id={HEADING_ID} className="mt-3 text-2xl font-semibold md:text-3xl">
                {title}
              </h2>
              <p className="mt-3 leading-relaxed text-ink/70">{body}</p>
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-4 border-t border-ink/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-semibold">{contactPrompt}</p>
            <Button to={localizePath('/contact', locale)} variant="brand" withArrow>
              {contactCta}
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  )
}
