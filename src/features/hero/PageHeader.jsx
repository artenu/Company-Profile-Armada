import { Container } from '@/components/ui'
import { content } from '@/content'
import { useLocale } from '@/hooks/useLocale'

// `page` is a key of content/<locale>/pageHeaders.js.
export function PageHeader({ page }) {
  const locale = useLocale()
  const { title, intro } = content[locale].pageHeaders[page]

  return (
    <header className="border-b border-ink/10 bg-ink/5 py-12 md:py-16">
      <Container>
        <span aria-hidden="true" className="block h-1 w-12 bg-brand" />
        <h1 className="mt-4 text-3xl font-bold md:text-4xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-ink/70">{intro}</p>
      </Container>
    </header>
  )
}
