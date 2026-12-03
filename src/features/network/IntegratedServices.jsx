import { Container, Heading, Section } from '@/components/ui'
import { content } from '@/content'
import { useLocale } from '@/hooks/useLocale'
import { cn } from '@/lib/cn'
import { getServiceGroups } from './lib/getNetwork'

const HEADING_ID = 'integrated-services-heading'

// A group with a long service list (Shipping Agency has 12) takes two columns on wide screens
// and splits its list in two, so the cards end up about the same height instead of the short
// ones stretching around empty space.
const LONG_LIST = 6

// One card per service group: category, the companies that run it, and what it covers.
export function IntegratedServices() {
  const locale = useLocale()
  const { integrated } = content[locale].network
  const groups = getServiceGroups(locale)

  return (
    <Section tone="muted" aria-labelledby={HEADING_ID}>
      <Container>
        <Heading id={HEADING_ID} title={integrated.title} intro={integrated.intro} />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {groups.map((group) => {
            const isWide = group.services.length > LONG_LIST
            return (
              <li
                key={group.id}
                className={cn(
                  'flex flex-col rounded-2xl bg-surface p-5 shadow-sm ring-1 ring-ink/5',
                  isWide && 'xl:col-span-2',
                )}
              >
                <h3 className="flex items-center gap-3 text-sm font-bold tracking-widest uppercase">
                  <span aria-hidden="true" className="h-0.5 w-6 bg-brand" />
                  {group.category}
                </h3>
                <ul className="mt-5 divide-y divide-ink/10 rounded-xl bg-ink/5 px-3.5">
                  {group.companies.map((company) => (
                    <li key={company} className="py-2.5 text-sm leading-snug font-semibold">
                      {company}
                    </li>
                  ))}
                </ul>
                <ul
                  className={cn(
                    'mt-5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink/80 marker:text-brand',
                    isWide && 'xl:columns-2 xl:gap-10',
                  )}
                >
                  {group.services.map((service) => (
                    <li key={service} className="break-inside-avoid">
                      {service}
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ul>
      </Container>
    </Section>
  )
}
