import { Briefcase, FileText } from 'lucide-react'
import { Button, Container, Heading, Section } from '@/components/ui'
import { content } from '@/content'
import { useLocale } from '@/hooks/useLocale'
import { localizePath } from '@/lib/i18n'

const HEADING_ID = 'careers-heading'

// /careers. Until HR supplies openings and how to apply, the two cards say that nothing is
// listed yet (content/<locale>/careers.js).
export function CareersOverview() {
  const locale = useLocale()
  const careers = content[locale].careers
  const blocks = [
    { id: 'openings', icon: Briefcase, title: careers.openingsTitle, body: careers.openings },
    { id: 'apply', icon: FileText, title: careers.applyTitle, body: careers.apply },
  ]

  return (
    <Section aria-labelledby={HEADING_ID}>
      <Container>
        <Heading
          as="h1"
          id={HEADING_ID}
          eyebrow={careers.eyebrow}
          title={careers.title}
          intro={careers.intro}
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {blocks.map(({ id, icon: Icon, title, body }) => (
            <li key={id} className="rounded-2xl bg-ink/5 p-6 md:p-8">
              <Icon aria-hidden="true" className="size-6 text-brand-dark" />
              <h2 className="mt-4 text-xl font-semibold">{title}</h2>
              <p className="mt-3 leading-relaxed text-ink/70">{body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-col gap-4 border-t border-ink/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold">{careers.contactPrompt}</p>
          <Button to={localizePath('/contact', locale)} variant="brand" withArrow>
            {careers.contactCta}
          </Button>
        </div>
      </Container>
    </Section>
  )
}
