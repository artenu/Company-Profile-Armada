import { Seo } from '@/components/layout'
import { ContactHeader, ContactSection } from '@/features/contact'

export function ContactPage() {
  return (
    <>
      <Seo page="contact" />
      <ContactHeader />
      <ContactSection />
    </>
  )
}
