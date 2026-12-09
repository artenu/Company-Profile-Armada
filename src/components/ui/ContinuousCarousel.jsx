import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import { Children, useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { cn } from '@/lib/cn'

const SPEED_PX_PER_SECOND = 45

// When the items overflow the track, a second, identical set lets it wrap to the first set
// without a visible jump. When they all fit (e.g. one or two articles), the items stand still
// and there is no second set, which would otherwise show up as duplicates.
export function ContinuousCarousel({ label, labels, itemClassName, className, children }) {
  const items = Children.toArray(children)
  const regionRef = useRef(null)
  const trackRef = useRef(null)
  const groupWidthRef = useRef(0)
  const strideRef = useRef(0)
  const pauseUntilRef = useRef(0)
  const prefersReducedMotion = usePrefersReducedMotion()
  const [isVisible, setIsVisible] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [hasFocus, setHasFocus] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [pages, setPages] = useState({ count: 1, active: 0 })
  // False until measured: the prerendered HTML has one set, so nothing is repeated without JS.
  const [loops, setLoops] = useState(false)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined

    function measure() {
      const stride = track.firstElementChild?.getBoundingClientRect().width ?? 0
      // The width of one set: up to where the repeat starts, or the whole track without one.
      const groupWidth = loops
        ? track.children[items.length]?.offsetLeft - track.firstElementChild?.offsetLeft
        : track.scrollWidth
      if (!stride || !groupWidth) return

      const overflows = groupWidth - track.clientWidth > 1
      if (overflows !== loops) {
        if (!overflows) track.scrollLeft = 0
        setLoops(overflows)
        return // measured again once the set is added or removed
      }
      strideRef.current = stride
      groupWidthRef.current = loops ? groupWidth : 0
      if (!loops) {
        setPages((previous) =>
          previous.count === 1 && previous.active === 0 ? previous : { count: 1, active: 0 },
        )
        return
      }

      const count = Math.max(1, Math.ceil((groupWidth - track.clientWidth - 2) / stride) + 1)
      const offset = ((track.scrollLeft % groupWidth) + groupWidth) % groupWidth
      const active = Math.min(count - 1, Math.round(offset / stride))
      setPages((previous) =>
        previous.count === count && previous.active === active ? previous : { count, active },
      )
    }

    measure()
    const resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(track)
    track.addEventListener('scroll', measure, { passive: true })
    return () => {
      resizeObserver.disconnect()
      track.removeEventListener('scroll', measure)
    }
  }, [items.length, loops])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.intersectionRatio >= 0.5),
      { threshold: 0.5 },
    )
    observer.observe(regionRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!loops || isPaused || isHovered || hasFocus || !isVisible || prefersReducedMotion) {
      return undefined
    }

    const track = trackRef.current
    let frame
    let lastTime
    function advance(time) {
      if (lastTime !== undefined && !document.hidden && time >= pauseUntilRef.current) {
        const groupWidth = groupWidthRef.current
        if (groupWidth > 0) {
          const next =
            track.scrollLeft + (Math.min(time - lastTime, 50) * SPEED_PX_PER_SECOND) / 1000
          track.scrollLeft = next >= groupWidth ? next - groupWidth : next
        }
      }
      lastTime = time
      frame = requestAnimationFrame(advance)
    }
    frame = requestAnimationFrame(advance)
    return () => cancelAnimationFrame(frame)
  }, [hasFocus, isHovered, isPaused, isVisible, loops, prefersReducedMotion])

  function move(direction) {
    const track = trackRef.current
    const groupWidth = groupWidthRef.current
    const stride = strideRef.current
    if (!track || !groupWidth || !stride) return
    const offset = track.scrollLeft % groupWidth
    const target = offset + direction * stride
    if (target < 0 || target >= groupWidth) {
      track.scrollLeft = (target + groupWidth) % groupWidth
    } else {
      track.scrollTo({ left: target, behavior: prefersReducedMotion ? 'instant' : 'smooth' })
    }
  }

  return (
    <div
      ref={regionRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className={className}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setHasFocus(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false)
      }}
      onPointerDown={() => {
        pauseUntilRef.current = performance.now() + 5000
      }}
      onPointerUp={() => {
        pauseUntilRef.current = performance.now() + 2500
      }}
      onPointerCancel={() => {
        pauseUntilRef.current = performance.now() + 2500
      }}
    >
      <ul
        ref={trackRef}
        tabIndex={0}
        aria-live="off"
        className="relative -mx-3 scrollbar-none flex overflow-x-auto py-2"
      >
        {items.map((item) => (
          <li key={item.key} className={cn('flex shrink-0 px-3', itemClassName)}>
            {item}
          </li>
        ))}
        {/* The repeat is for the eye only: screen readers and the Tab key skip it. */}
        {loops &&
          items.map((item) => (
            <li
              key={`repeat-${item.key}`}
              aria-hidden="true"
              inert
              className={cn('flex shrink-0 px-3', itemClassName)}
            >
              {item}
            </li>
          ))}
      </ul>

      {pages.count > 1 && (
        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            aria-label={labels.previous}
            onClick={() => move(-1)}
            className="rounded-full border border-ink/20 p-2 text-ink transition-colors hover:border-brand hover:text-brand-dark"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
          </button>
          <ul className="flex justify-center">
            {Array.from({ length: pages.count }, (_, page) => (
              <li key={page}>
                <button
                  type="button"
                  aria-label={`${labels.goTo} ${page + 1}`}
                  aria-current={pages.active === page ? 'true' : undefined}
                  onClick={() => {
                    trackRef.current.scrollTo({
                      left: page * strideRef.current,
                      behavior: prefersReducedMotion ? 'instant' : 'smooth',
                    })
                  }}
                  className="group p-2.5"
                >
                  <span
                    className={cn(
                      'block h-1.5 w-1.5 rounded-full bg-ink/55 transition-all duration-300 group-hover:bg-ink/80',
                      pages.active === page && 'w-8 bg-brand group-hover:bg-brand',
                    )}
                  />
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            aria-label={labels.next}
            onClick={() => move(1)}
            className="rounded-full border border-ink/20 p-2 text-ink transition-colors hover:border-brand hover:text-brand-dark"
          >
            <ArrowRight aria-hidden="true" className="size-4" />
          </button>
          <button
            type="button"
            aria-label={isPaused ? labels.resume : labels.pause}
            onClick={() => setIsPaused((previous) => !previous)}
            className="rounded-full border border-ink/20 p-2 text-ink transition-colors hover:border-brand hover:text-brand-dark"
          >
            {isPaused ? (
              <Play aria-hidden="true" className="size-4" />
            ) : (
              <Pause aria-hidden="true" className="size-4" />
            )}
          </button>
        </div>
      )}
    </div>
  )
}
