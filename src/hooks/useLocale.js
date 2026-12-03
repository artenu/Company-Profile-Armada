import { useLocation } from 'react-router'
import { getLocaleFromPath } from '@/lib/i18n'

export function useLocale() {
  const { pathname } = useLocation()
  return getLocaleFromPath(pathname)
}
