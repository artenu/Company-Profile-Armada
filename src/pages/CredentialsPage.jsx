import { Seo } from '@/components/layout'
import {
  AssociationMembershipsSection,
  CertificationsSection,
  CredentialsHeader,
} from '@/features/credentials'

export function CredentialsPage() {
  return (
    <>
      <Seo page="credentials" />
      <CredentialsHeader />
      <CertificationsSection showEyebrow={false} />
      <AssociationMembershipsSection />
    </>
  )
}
