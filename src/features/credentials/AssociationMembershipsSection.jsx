import { Container, Heading, Section } from '@/components/ui'
import { associations, content, membershipDocuments } from '@/content'
import { useLocale } from '@/hooks/useLocale'
import { AssociationCard } from './components/AssociationCard'

const HEADING_ID = 'association-memberships-heading'

// Each card is as many columns wide as it has documents, so every document thumbnail gets the
// same width and all of them are visible at once, without tabs or a carousel.
const CARD_SPAN = { 1: '', 2: 'md:col-span-2', 3: 'md:col-span-2 lg:col-span-3' }

export function AssociationMembershipsSection() {
  const locale = useLocale()
  const { associations: labels, documents, viewer } = content[locale].credentials

  return (
    <Section aria-labelledby={HEADING_ID}>
      <Container>
        {/* Only used on /credential, under the page title, so no eyebrow (see CertificationsSection). */}
        <Heading id={HEADING_ID} title={labels.title} intro={labels.intro} align="center" />

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {associations.map((association) => {
            const associationDocuments = membershipDocuments.filter(
              (item) => item.association === association.id,
            )
            return (
              <AssociationCard
                key={association.id}
                association={association}
                documents={associationDocuments}
                labels={labels}
                documentLabels={documents}
                viewer={viewer}
                className={CARD_SPAN[Math.min(associationDocuments.length, 3)]}
              />
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
