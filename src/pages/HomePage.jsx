import { Seo } from '@/components/layout'
import { AboutSummarySection } from '@/features/about'
import { ContactCta } from '@/features/contact'
import { AssociationsSection, CertificationsSection } from '@/features/credentials'
import { HeroSection } from '@/features/hero'
import { NetworkSection } from '@/features/network'
import { LatestNewsSection } from '@/features/news'

// Section backgrounds alternate (default / muted) so each block reads as its own band.
export function HomePage() {
  return (
    <>
      <Seo page="home" />
      <HeroSection />
      <AboutSummarySection />
      <NetworkSection />
      <LatestNewsSection />
      <CertificationsSection />
      <AssociationsSection />
      <ContactCta />
    </>
  )
}
