import { Seo } from '@/components/layout'
import { CareersOverview } from '@/features/careers'

export function CareersPage() {
  return (
    <>
      <Seo page="careers" />
      <CareersOverview />
    </>
  )
}
