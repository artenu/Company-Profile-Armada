// Order here is the display order in the language switcher.
export const LOCALES = ['id', 'en']
export const DEFAULT_LOCALE = 'en'

export function getLocaleFromPath(pathname) {
  const firstSegment = pathname.split('/')[1]
  return LOCALES.includes(firstSegment) ? firstSegment : DEFAULT_LOCALE
}

// The default locale has no URL prefix: /about (en), /id/about (id).
export function localizePath(path, locale) {
  if (locale === DEFAULT_LOCALE) return path
  return path === '/' ? `/${locale}` : `/${locale}${path}`
}

export function stripLocale(pathname) {
  const locale = getLocaleFromPath(pathname)
  if (locale === DEFAULT_LOCALE) return pathname
  const rest = pathname.slice(locale.length + 1)
  return rest === '' ? '/' : rest
}
