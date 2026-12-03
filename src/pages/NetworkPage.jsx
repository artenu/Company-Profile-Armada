import { Seo } from '@/components/layout'
import { IntegratedServices, NetworkOverview } from '@/features/network'

export function NetworkPage() {
  return (
    <>
      <Seo page="network" />
      <NetworkOverview />
      <IntegratedServices />
    </>
  )
}
