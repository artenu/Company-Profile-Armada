import { Seo } from '@/components/layout'
import { ServicesOverview } from '@/features/services'

export function ServicesPage() {
  return (
    <>
      <Seo page="services" />
      <ServicesOverview />
    </>
  )
}
