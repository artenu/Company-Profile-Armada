import { Container, Heading } from '@/components/ui'
import { content } from '@/content'
import { useLocale } from '@/hooks/useLocale'

const HEADING_ID = 'credentials-heading'

// Top of /credential: the page title (h1) for the two sections below, which each carry an h2.
export function CredentialsHeader() {
  const locale = useLocale()
  const { eyebrow, title, intro } = content[locale].credentials.page

  return (
    <section aria-labelledby={HEADING_ID}>
      <Container className="py-12 md:py-16">
        <Heading as="h1" id={HEADING_ID} eyebrow={eyebrow} title={title} intro={intro} />
      </Container>
    </section>
  )
}
