import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Children, useRef } from 'react'
import { useScrollSnapPages } from '@/hooks/useScrollSnapPages'
import { cn } from '@/lib/cn'

// Horizontal scroll-snap carousel: swipe on touch, trackpad or keyboard on desktop, plus dots.
// Dots appear only when the items do not all fit, so a 3-photo gallery is a plain
// row on desktop and becomes swipeable on smaller screens.
//
// `itemClassName` sets each item's width with basis-* fractions (e.g. "basis-4/5 lg:basis-1/3").
// Items are spaced with padding rather than `gap` so the fractions add up to exactly 100%.
// `labels`: { goTo, previous?, next? } — localized navigation labels.
// Inactive dots use ink/55 so they keep 3:1 against the page (WCAG 1.4.11 non-text contrast).
export function Carousel({
  label,
  labels,
  itemClassName,
  className,
  showArrows = false,
  centerWhenFits = false,
  children,
}) {
  const trackRef = useRef(null)
  const { pageCount, activePage, goToPage } = useScrollSnapPages(trackRef)
  const isScrollable = pageCount > 1

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} className={className}>
      <ul
        ref={trackRef}
        // A scrollable region must be reachable by keyboard (arrow keys then scroll it).
        tabIndex={isScrollable ? 0 : undefined}
        className={cn(
          'relative -mx-3 scrollbar-none flex snap-x snap-mandatory overflow-x-auto py-2 motion-safe:scroll-smooth',
          centerWhenFits && Children.count(children) <= 3 && 'lg:justify-center',
        )}
      >
        {Children.toArray(children).map((child) => (
          <li key={child.key} className={cn('flex shrink-0 snap-start px-3', itemClassName)}>
            {child}
          </li>
        ))}
      </ul>

      {isScrollable && (
        <div className="mt-4 flex items-center justify-center gap-3">
          {showArrows && (
            <button
              type="button"
              aria-label={labels.previous}
              disabled={activePage === 0}
              onClick={() => goToPage(activePage - 1)}
              className="rounded-full border border-ink/20 p-2 text-ink transition-colors hover:border-brand hover:text-brand-dark disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-ink/20 disabled:hover:text-ink"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
            </button>
          )}
          <ul className="flex justify-center">
            {Array.from({ length: pageCount }, (_, page) => {
              const isActive = page === activePage
              return (
                <li key={page}>
                  <button
                    type="button"
                    aria-label={`${labels.goTo} ${page + 1}`}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => goToPage(page)}
                    className="group p-2.5"
                  >
                    <span
                      className={cn(
                        'block h-1.5 w-1.5 rounded-full bg-ink/55 transition-all duration-300 group-hover:bg-ink/80',
                        isActive && 'w-8 bg-brand group-hover:bg-brand',
                      )}
                    />
                  </button>
                </li>
              )
            })}
          </ul>
          {showArrows && (
            <button
              type="button"
              aria-label={labels.next}
              disabled={activePage === pageCount - 1}
              onClick={() => goToPage(activePage + 1)}
              className="rounded-full border border-ink/20 p-2 text-ink transition-colors hover:border-brand hover:text-brand-dark disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-ink/20 disabled:hover:text-ink"
            >
              <ArrowRight aria-hidden="true" className="size-4" />
            </button>
          )}
        </div>
      )}
    </div>
  )
}
