import { Seo } from '@/components/layout'
import {
  HoldingStructureSection,
  LeadershipSection,
  MilestonesSection,
  StorySection,
} from '@/features/about'

export function AboutPage() {
  return (
    <>
      <Seo page="about" />
      <StorySection />
      <MilestonesSection />
      <LeadershipSection />
      <HoldingStructureSection />
    </>
  )
}
