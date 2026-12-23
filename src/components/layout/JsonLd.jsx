// Menulis data schema.org sebagai <script type="application/ld+json">, untuk mesin pencari dan AI.
export function JsonLd({ data }) {
  const json = { '@context': 'https://schema.org', ...data }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json).replace(/</g, '\\u003c') }}
    />
  )
}
