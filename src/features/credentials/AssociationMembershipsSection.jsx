import { Container, Heading, Section } from '@/components/ui'
import { associations, content, membershipDocuments } from '@/content'
import { useLocale } from '@/hooks/useLocale'
import { AssociationCard } from './components/AssociationCard'

const HEADING_ID = 'association-memberships-heading'

// A card with several documents is two columns wide, so every thumbnail gets about the same width
// and the three associations fit in one row. Beyond two documents the card shows a carousel.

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
                className={associationDocuments.length > 1 ? 'md:col-span-2' : undefined}
              />
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
