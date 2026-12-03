import { content, integratedServiceGroups, networkLocations } from '@/content'

// Locations in pin order with this locale's site names: [{ id, number, region, sites: [] }].
export function getLocations(locale) {
  const { sites } = content[locale].network
  return networkLocations.map((location, index) => ({
    ...location,
    number: index + 1,
    sites: sites[location.id],
  }))
}

// Service groups with this locale's category and service list: [{ id, companies, category, services }].
export function getServiceGroups(locale) {
  const { groups } = content[locale].network.integrated
  return integratedServiceGroups.map((group) => ({ ...group, ...groups[group.id] }))
}
