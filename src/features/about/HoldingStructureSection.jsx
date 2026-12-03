import { Container, Heading, Section } from '@/components/ui'
import { content, holdingStructure } from '@/content'
import { useLocale } from '@/hooks/useLocale'
import { HoldingTree } from './components/HoldingTree'
import { ABOUT_SECTION_IDS } from './sectionIds'

const HEADING_ID = 'holding-heading'

export function HoldingStructureSection() {
  const locale = useLocale()
  const { holding } = content[locale].about
  const { intlLocale } = content[locale].meta

  return (
    <Section
      id={ABOUT_SECTION_IDS.holding}
      tone="muted"
      aria-labelledby={HEADING_ID}
      className="scroll-mt-20"
    >
      <Container>
        <Heading id={HEADING_ID} title={holding.title} intro={holding.intro} align="center" />
        <div className="mt-12">
          <HoldingTree root={holdingStructure} labels={holding} intlLocale={intlLocale} />
        </div>
      </Container>
    </Section>
  )
}
