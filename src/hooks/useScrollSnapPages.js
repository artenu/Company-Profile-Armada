import { useCallback, useEffect, useState } from 'react'

// Tolerance for sub-pixel rounding when comparing scroll positions.
const EPSILON = 2

// Tracks the "pages" of a horizontal scroll-snap track whose children all have the same width.
// A page is one snap position. pageCount is 1 when everything fits, so callers can hide the
// controls instead of showing dots that do nothing.
export function useScrollSnapPages(trackRef) {
  const [pages, setPages] = useState({ count: 1, active: 0 })

  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined

    function measure() {
      const stride = track.firstElementChild?.getBoundingClientRect().width ?? 0
      const maxScroll = track.scrollWidth - track.clientWidth
      if (stride === 0 || maxScroll <= EPSILON) {
        setPages((prev) => (prev.count === 1 && prev.active === 0 ? prev : { count: 1, active: 0 }))
        return
      }
      const count = Math.ceil((maxScroll - EPSILON) / stride) + 1
      const atEnd = track.scrollLeft >= maxScroll - EPSILON
      const active = atEnd ? count - 1 : Math.min(count - 1, Math.round(track.scrollLeft / stride))
      setPages((prev) =>
        prev.count === count && prev.active === active ? prev : { count, active },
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
  }, [trackRef])

  // The browser clamps past the end, so the last page always lands flush right.
  // Smoothness comes from the track's CSS (motion-safe:scroll-smooth).
  const goToPage = useCallback(
    (page) => {
      const track = trackRef.current
      const item = track?.children[page]
      if (!item) return
      track.scrollTo({ left: item.offsetLeft - track.firstElementChild.offsetLeft })
    },
    [trackRef],
  )

  return { pageCount: pages.count, activePage: pages.active, goToPage }
}
