import { Container, Section } from '@/components/ui'
import { content } from '@/content'
import { useLocale } from '@/hooks/useLocale'
import { ContactDetails } from './components/ContactDetails'
import { ContactForm } from './components/ContactForm'

// Body of /contact: contact details on the left, the message form on the right.
export function ContactSection() {
  const locale = useLocale()
  const { details, form } = content[locale].contactPage

  return (
    <Section tone="muted">
      <Container className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <ContactDetails labels={details} />
        </div>
        <div className="lg:col-span-7">
          <ContactForm labels={form} />
        </div>
      </Container>
    </Section>
  )
}
