import { useEffect } from 'react'
import { company, content } from '@/content'
import { useLocale } from '@/hooks/useLocale'

// Company name first, then the page (client's choice, 2026-11-23): "PT Armada Logistik Indonesia — Contact".
function buildTitle(title) {
  return title ? `${company.name} — ${title}` : company.name
}

// Pass `page` to use the entry from content/<locale>/seo.js, or pass
// title/description directly for detail pages whose data comes from a feature.
export function Seo({ page, title, description, image, noIndex = false }) {
  const locale = useLocale()
  const pageSeo = page ? content[locale].seo[page] : {}
  const fullTitle = buildTitle(title ?? pageSeo.title)
  const metaDescription = description ?? pageSeo.description
  // Link previews (WhatsApp, Facebook, LinkedIn) need a full URL, e.g. for /news-images/… covers.
  const imageUrl = image?.startsWith('/') ? `${company.siteUrl}${image}` : image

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
      <meta property="og:locale" content={locale} />
      {imageUrl && <meta property="og:image" content={imageUrl} />}
      {noIndex && <meta name="robots" content="noindex" />}
    </>
  )
}
