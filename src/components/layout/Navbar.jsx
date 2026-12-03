import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import logo from '@/assets/images/brand/logo-armada.png'
import { Container } from '@/components/ui'
import { company, content } from '@/content'
import { useLocale } from '@/hooks/useLocale'
import { localizePath } from '@/lib/i18n'
import { LanguageSwitcher } from './LanguageSwitcher'
import { MobileMenu } from './MobileMenu'
import { NavbarActions } from './NavbarActions'
import { NavLinks } from './NavLinks'

const MOBILE_MENU_ID = 'mobile-menu'
const LOGO_WIDTH = 535
const LOGO_HEIGHT = 128

// The full menu fits from xl (1280px) up. Below that a toggle opens MobileMenu: with the
// Indonesian labels, logo + menu + actions need about 1,040px, more than lg (1024px) offers.
export function Navbar() {
  const locale = useLocale()
  const { pathname } = useLocation()
  const { navigation } = content[locale]
  const toggleRef = useRef(null)

  // The menu belongs to the page it was opened on, so any navigation (a menu link, the language
  // switch, Back) closes it.
  const [openOnPath, setOpenOnPath] = useState(null)
  const isMenuOpen = openOnPath === pathname
  const closeMenu = () => setOpenOnPath(null)

  // Escape closes the menu wherever focus is, and focus goes back to the toggle so keyboard users
  // continue from where they opened it.
  useEffect(() => {
    if (!isMenuOpen) return undefined
    function closeOnEscape(event) {
      if (event.key !== 'Escape') return
      setOpenOnPath(null)
      toggleRef.current?.focus()
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [isMenuOpen])

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-surface">
      {/* Below sm the logo and gaps are a little smaller so logo, language switch and menu toggle
          fit on a 320px screen without horizontal scrolling (WCAG 1.4.10). */}
      <Container className="flex h-20 items-center justify-between gap-3 sm:gap-6 2xl:gap-8">
        <Link to={localizePath('/', locale)} onClick={closeMenu} className="shrink-0">
          <img
            src={logo}
            alt={company.name}
            width={LOGO_WIDTH}
            height={LOGO_HEIGHT}
            className="h-8 w-auto sm:h-10"
          />
        </Link>

        <nav aria-label={navigation.mainLabel} className="hidden xl:block">
          <NavLinks
            items={navigation.main}
            locale={locale}
            submenuToggle={navigation.submenuToggle}
          />
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3 2xl:gap-4">
          <LanguageSwitcher locale={locale} label={navigation.languageLabel} />
          <div className="hidden xl:block">
            <NavbarActions labels={navigation.actions} />
          </div>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls={MOBILE_MENU_ID}
            aria-label={isMenuOpen ? navigation.menuClose : navigation.menuOpen}
            onClick={() => setOpenOnPath(isMenuOpen ? null : pathname)}
            className="rounded-lg p-2 text-ink hover:bg-ink/5 xl:hidden"
          >
            {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </Container>

      <MobileMenu
        id={MOBILE_MENU_ID}
        isOpen={isMenuOpen}
        navigation={navigation}
        locale={locale}
        onNavigate={closeMenu}
      />
    </header>
  )
}
