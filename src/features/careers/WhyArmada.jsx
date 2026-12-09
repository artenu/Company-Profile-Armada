import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { Container, Heading, Section } from '@/components/ui'
import { content } from '@/content'
import { useLocale } from '@/hooks/useLocale'
import { localizePath } from '@/lib/i18n'

const HEADING_ID = 'why-armada-heading'

// Three reasons to join, each pointing to the page that backs it up (milestones, network,
// credentials).
export function WhyArmada() {
  const locale = useLocale()
  const { eyebrow, title, items } = content[locale].careers.why

  return (
    <Section aria-labelledby={HEADING_ID} tone="muted">
      <Container>
        <Heading id={HEADING_ID} eyebrow={eyebrow} title={title} />
        <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {items.map(({ id, title: itemTitle, body, link }, index) => (
            <li key={id} className="border-t-2 border-brand pt-6">
              <p aria-hidden="true" className="text-sm font-bold text-brand-dark">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-2 text-xl font-semibold">{itemTitle}</h3>
              <p className="mt-3 leading-relaxed text-ink/70">{body}</p>
              <Link
                to={localizePath(link.to, locale)}
                className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-dark hover:text-ink"
              >
                {link.label}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
