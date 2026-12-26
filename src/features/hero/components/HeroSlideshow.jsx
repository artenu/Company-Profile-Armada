import { useEffect, useState } from 'react'
import { cn } from '@/lib/cn'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

const SLIDE_DURATION_MS = 6000

// Background photos crossfade every 6 s with a slow zoom on the active one. The photos are
// decorative; the heading carries the message.
//
// Reduced-motion preference disables automatic rotation.
// `slides`: [{ id, src, width, height }]
// `labels`: { group, slide }
export function HeroSlideshow({ slides, labels }) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const isPlaying = !prefersReducedMotion && slides.length > 1

  useEffect(() => {
    if (!isPlaying) return undefined
    const timer = setTimeout(
      () => setActiveIndex((index) => (index + 1) % slides.length),
      SLIDE_DURATION_MS,
    )
    return () => clearTimeout(timer)
  }, [isPlaying, activeIndex, slides.length])

  function pick(index) {
    setActiveIndex(index)
  }

  return (
    <>
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        {slides.map((slide, index) => {
          const isActive = index === activeIndex
          return (
            <picture key={slide.id}>
              {slide.mobile && (
                <source
                  media="(max-width: 767px)"
                  srcSet={slide.mobile.src}
                  width={slide.mobile.width}
                  height={slide.mobile.height}
                />
              )}
              <img
                src={slide.src}
                width={slide.width}
                height={slide.height}
                alt=""
                fetchPriority={index === 0 ? 'high' : 'low'}
                decoding="async"
                className={cn(
                  'absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-1000 ease-in-out motion-reduce:transition-none',
                  isActive && 'animate-hero-zoom opacity-100 motion-reduce:animate-none',
                )}
              />
            </picture>
          )
        })}
      </div>

      {slides.length > 1 && (
        <ul
          aria-label={labels.group}
          className="absolute right-4 bottom-6 flex sm:right-6 lg:right-8"
        >
          {slides.map((slide, index) => {
            const isActive = index === activeIndex
            return (
              <li key={slide.id}>
                <button
                  type="button"
                  aria-label={`${labels.slide} ${index + 1}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => pick(index)}
                  className="group p-2.5 focus-visible:outline-surface"
                >
                  <span
                    className={cn(
                      'block h-1.5 w-1.5 rounded-full bg-surface/75 transition-all duration-300 group-hover:bg-surface',
                      isActive && 'w-8 bg-brand group-hover:bg-brand',
                    )}
                  />
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </>
  )
}
