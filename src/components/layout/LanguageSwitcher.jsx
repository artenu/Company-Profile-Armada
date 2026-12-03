import { Link, useLocation } from 'react-router'
import { content } from '@/content'
import { cn } from '@/lib/cn'
import { LOCALES, localizePath, stripLocale } from '@/lib/i18n'

export function LanguageSwitcher({ locale, label }) {
  const { pathname } = useLocation()
  const basePath = stripLocale(pathname)

  return (
    <nav aria-label={label}>
      <ul className="flex items-center gap-1 text-sm font-bold">
        {LOCALES.map((targetLocale) => {
          const { meta } = content[targetLocale]
          const isCurrent = targetLocale === locale

          return (
            <li key={targetLocale}>
              <Link
                to={localizePath(basePath, targetLocale)}
                hrefLang={targetLocale}
                lang={targetLocale}
                title={meta.name}
                aria-current={isCurrent ? 'true' : undefined}
                className={cn(
                  'rounded-lg px-3 py-1.5 text-ink transition-colors hover:bg-ink/5',
                  isCurrent && 'bg-ink text-surface hover:bg-ink',
                )}
              >
                <span aria-hidden="true">{meta.short}</span>
                <span className="sr-only">{meta.name}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
