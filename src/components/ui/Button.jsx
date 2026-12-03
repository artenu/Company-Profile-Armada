import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { cn } from '@/lib/cn'

// `brand` uses brand-dark, not brand: white small text on brand fails WCAG AA (PROJECT_CONTEXT §8).
// `light` / `outlineLight` are for buttons placed on photos or dark sections.
const VARIANTS = {
  solid: 'bg-ink text-surface hover:bg-ink/85',
  outline: 'border border-ink text-ink hover:bg-ink hover:text-surface',
  brand: 'bg-brand-dark text-surface hover:bg-ink',
  light: 'bg-surface text-ink hover:bg-surface/85',
  outlineLight: 'border border-surface text-surface hover:bg-surface hover:text-ink',
}

const BASE =
  'group inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors duration-200'

// `to` renders an in-app router link; `href` renders a plain anchor (hash, external, tel:, etc).
// `withArrow` marks a primary "go somewhere" action; the arrow nudges right on hover.
export function Button({
  to,
  href,
  variant = 'solid',
  withArrow = false,
  className,
  children,
  ...rest
}) {
  const classes = cn(BASE, VARIANTS[variant], className)
  const content = (
    <>
      {children}
      {withArrow && (
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-hover:translate-x-1"
        />
      )}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }

  return (
    <a href={href} className={classes} {...rest}>
      {content}
    </a>
  )
}
