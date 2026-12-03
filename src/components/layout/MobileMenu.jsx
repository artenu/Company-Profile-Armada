import { Container } from '@/components/ui'
import { NavbarActions } from './NavbarActions'
import { NavLinks } from './NavLinks'

// Always in the DOM (hidden while closed) so the toggle's aria-controls points at a real element.
// It sits inside the sticky header, so it is limited to the screen height below the navbar and
// scrolls on its own: on a short screen (landscape phone) the last links stay reachable.
export function MobileMenu({ id, isOpen, navigation, locale, onNavigate }) {
  return (
    <div
      id={id}
      hidden={!isOpen}
      className="max-h-below-header overflow-y-auto overscroll-contain border-t border-ink/10 bg-surface xl:hidden"
    >
      <Container className="space-y-4 py-4">
        <nav aria-label={navigation.mainLabel}>
          <NavLinks
            items={navigation.main}
            locale={locale}
            variant="mobile"
            onNavigate={onNavigate}
          />
        </nav>
        <div className="border-t border-ink/10 pt-4">
          <NavbarActions labels={navigation.actions} stacked onNavigate={onNavigate} />
        </div>
      </Container>
    </div>
  )
}
