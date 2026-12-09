import { Seo } from '@/components/layout'
import { CareerAreas, CareersHeader, OpenPositions, WhyArmada } from '@/features/careers'

export function CareersPage() {
  return (
    <>
      <Seo page="careers" />
      <CareersHeader />
      <CareerAreas />
      <WhyArmada />
      <OpenPositions />
    </>
  )
}
