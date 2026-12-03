import { content, serviceMedia } from '@/content'

// Joins one locale's copy with the shared photos. Gallery photos get their alt text and
// caption by id, so the photo order lives in one place (content/shared/serviceMedia.js).
function withMedia(item) {
  const media = serviceMedia[item.slug]
  return {
    ...item,
    card: media.card,
    cover: { ...media.cover, alt: item.coverAlt },
    gallery: media.gallery.map((photo) => ({ ...photo, ...item.gallery[photo.id] })),
  }
}

export function getServices(locale) {
  return content[locale].services.items.map(withMedia)
}

// Returns undefined for an unknown slug so the page can render its not-found state.
export function findService(locale, slug) {
  const item = content[locale].services.items.find((service) => service.slug === slug)
  return item && withMedia(item)
}
