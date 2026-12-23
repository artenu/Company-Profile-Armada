import { useEffect } from 'react'
import { company, content } from '@/content'
import { useLocale } from '@/hooks/useLocale'
import { JsonLd } from './JsonLd'

// Company name first, then the page (client's choice, 2026-11-23): "PT Armada Logistik Indonesia — Contact".
function buildTitle(title) {
  return title ? `${company.name} — ${title}` : company.name
}

const DEFAULT_OG_IMAGE = '/og-image.jpg'

// Pass `page` to use the entry from content/<locale>/seo.js, or pass
// title/description directly for detail pages whose data comes from a feature.
export function Seo({ page, title, description, image, noIndex = false, jsonLd }) {
  const locale = useLocale()
  const pageSeo = page ? content[locale].seo[page] : {}
  const fullTitle = buildTitle(title ?? pageSeo.title)
  const metaDescription = description ?? pageSeo.description
  // Link previews (WhatsApp, Facebook, LinkedIn) need a full URL, e.g. for /news-images/… covers.
  const ogImage = image ?? DEFAULT_OG_IMAGE
  const imageUrl = ogImage.startsWith('/') ? `${company.siteUrl}${ogImage}` : ogImage

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content={locale === 'en' ? 'en_US' : 'id_ID'} />
      {imageUrl && <meta property="og:image" content={imageUrl} />}
      <meta property="og:site_name" content={company.name} />
      <meta name="twitter:card" content={'summary_large_image'} />
      {noIndex && <meta name="robots" content="noindex" />}
      {jsonLd && <JsonLd data={jsonLd} />}
    </>
  )
}
