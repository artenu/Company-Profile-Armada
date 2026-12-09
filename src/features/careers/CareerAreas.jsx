import { Anchor, Briefcase, FileCheck, Plane, Truck, Warehouse } from 'lucide-react'
import { Container, Heading, Section } from '@/components/ui'
import { content } from '@/content'
import { useLocale } from '@/hooks/useLocale'

const HEADING_ID = 'career-areas-heading'

// Icon per work area, keyed by the item ids in content/<locale>/careers.js → areas.items.
const ICONS = {
  port: Anchor,
  transport: Truck,
  warehouse: Warehouse,
  agency: FileCheck,
  forwarding: Plane,
  office: Briefcase,
}

// The kinds of work at Armada, one card each.
export function CareerAreas() {
  const locale = useLocale()
  const { eyebrow, title, intro, items } = content[locale].careers.areas

  return (
    <Section aria-labelledby={HEADING_ID}>
      <Container>
        <Heading id={HEADING_ID} eyebrow={eyebrow} title={title} intro={intro} />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ id, title: areaTitle, body }) => {
            const Icon = ICONS[id] ?? Briefcase
            return (
              <li key={id} className="rounded-2xl border border-ink/10 bg-surface p-6 md:p-8">
                <span className="grid size-12 place-items-center rounded-xl bg-brand/10">
                  <Icon aria-hidden="true" className="size-6 text-brand-dark" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{areaTitle}</h3>
                <p className="mt-2 leading-relaxed text-ink/70">{body}</p>
              </li>
            )
          })}
        </ul>
      </Container>
    </Section>
  )
}
