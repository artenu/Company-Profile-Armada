import { Link, NavLink } from 'react-router'
import { cn } from '@/lib/cn'
import { localizePath } from '@/lib/i18n'
import { NavDropdown } from './NavDropdown'

const VARIANTS = {
  desktop: {
    list: 'flex items-center gap-5 2xl:gap-8',
    link: 'border-b-2 border-transparent py-1.5 text-sm whitespace-nowrap font-semibold text-ink transition-colors hover:text-brand-dark',
    active: 'border-brand',
  },
  mobile: {
    list: 'flex flex-col gap-1',
    link: 'block rounded-lg px-3 py-3 font-semibold text-ink hover:bg-ink/5',
    active: 'bg-ink/5 text-brand-dark',
  },
}

// Items with `children` (e.g. About Us) get a dropdown on desktop; in the mobile menu their
// children are listed, indented, below them.
// `submenuToggle`: name of the dropdown button, with {label} for the item (desktop only).
export function NavLinks({ items, locale, variant = 'desktop', onNavigate, submenuToggle }) {
  const styles = VARIANTS[variant]

  return (
    <ul className={styles.list}>
      {items.map((item) => {
        if (item.children && variant === 'desktop') {
          return (
            <NavDropdown
              key={item.id}
              item={item}
              locale={locale}
              linkClassName={styles.link}
              activeClassName={styles.active}
              toggleLabel={submenuToggle}
            />
          )
        }

        return (
          <li key={item.id}>
            <NavLink
              to={localizePath(item.path, locale)}
              end={item.path === '/'}
              onClick={onNavigate}
              className={({ isActive }) => cn(styles.link, isActive && styles.active)}
            >
              {item.label}
            </NavLink>
            {item.children && (
              <ul className="mt-1 mb-2 ml-3 space-y-1 border-l-2 border-ink/10 pl-3">
                {item.children.map((child) => (
                  <li key={child.id}>
                    <Link
                      to={localizePath(child.path, locale)}
                      onClick={onNavigate}
                      className="block rounded-lg px-3 py-2 text-sm font-semibold text-ink/80 hover:bg-ink/5 hover:text-brand-dark"
                    >
                      {child.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        )
      })}
    </ul>
  )
}
