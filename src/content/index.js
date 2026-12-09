import { en } from './en'
import { id } from './id'

// Keys must match LOCALES in lib/i18n.js. Every locale exports the same shape.
export const content = { en, id }

export { company } from './shared/company'
export { associations, certifications, membershipDocuments } from './shared/credentials'
export {
  careersBanner,
  contactBanner,
  contactImage,
  heroSlides,
  networkMap,
  serviceImages,
} from './shared/media'
export { holdingStructure, leaders, milestoneImages } from './shared/about'
export { integratedServiceGroups, networkLocations } from './shared/network'
export { serviceMedia, servicesHeaderImages } from './shared/serviceMedia'
