import { ChevronDown } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { cn } from '@/lib/cn'
import { localizePath } from '@/lib/i18n'

// A desktop menu item with a submenu (disclosure pattern). The label stays a link to its page;
// the chevron button, or hovering with a mouse, shows the submenu. It closes with Escape (focus
// returns to the button), when focus or the mouse leaves the item, and after a link is chosen
// (WCAG 1.4.13). Hover is mouse-only so a tap on a touch laptop is not opened and closed at once.
// `item`: { label, path, children: [{ id, label, path }] }; `toggleLabel`: the button's name.
export function NavDropdown({ item, locale, linkClassName, activeClassName, toggleLabel }) {
  const [isOpen, setIsOpen] = useState(false)
  const buttonRef = useRef(null)
  const menuId = useId()
  const { pathname } = useLocation()
  // Highlighted on its own page and on a submenu page elsewhere, e.g. About Us on /credential.
  const onChildPage = item.children.some(
    (child) => localizePath(child.path.split('#')[0], locale) === pathname,
  )

  useEffect(() => {
    if (!isOpen) return undefined
    function closeOnEscape(event) {
      if (event.key !== 'Escape') return
      setIsOpen(false)
      buttonRef.current?.focus()
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [isOpen])

  function openOnMouse(event) {
    if (event.pointerType === 'mouse') setIsOpen(true)
  }

  function closeOnMouse(event) {
    if (event.pointerType === 'mouse') setIsOpen(false)
  }

  function closeWhenFocusLeaves(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false)
  }

  return (
    <li
      className="relative flex items-center gap-1"
      onPointerEnter={openOnMouse}
      onPointerLeave={closeOnMouse}
      onBlur={closeWhenFocusLeaves}
    >
      <NavLink
        to={localizePath(item.path, locale)}
        className={({ isActive }) =>
          cn(linkClassName, (isActive || onChildPage) && activeClassName)
        }
      >
        {item.label}
      </NavLink>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        aria-label={toggleLabel.replace('{label}', () => item.label)}
        onClick={() => setIsOpen((open) => !open)}
        className="rounded-md p-1 text-ink transition-colors hover:bg-ink/5 hover:text-brand-dark"
      >
        <ChevronDown
          aria-hidden="true"
          className={cn('size-4 motion-safe:transition-transform', isOpen && 'rotate-180')}
        />
      </button>

      {/* pt-3 bridges the gap below the bar, so the mouse can reach the panel without leaving. */}
      <div id={menuId} hidden={!isOpen} className="absolute top-full left-0 pt-3">
        <ul className="min-w-56 rounded-xl bg-surface p-2 shadow-xl ring-1 ring-ink/10">
          {item.children.map((child) => (
            <li key={child.id}>
              <Link
                to={localizePath(child.path, locale)}
                onClick={() => setIsOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-semibold whitespace-nowrap text-ink transition-colors hover:bg-ink/5 hover:text-brand-dark"
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  )
}
