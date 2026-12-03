import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { cn } from '@/lib/cn'
import { localizePath } from '@/lib/i18n'

// Spans for a 12-column grid, by position: rows of 7/5, 5/7 and 4/4/4 as in the design.
// On mobile the grid has 2 columns, so the odd last tile spans both.
const TILE_SPANS = [
  'sm:col-span-7',
  'sm:col-span-5',
  'sm:col-span-5',
  'sm:col-span-7',
  'sm:col-span-4',
  'sm:col-span-4',
  'col-span-2 sm:col-span-4',
]
const FALLBACK_SPAN = 'sm:col-span-4'

// `items`: [{ slug, name, image: { src, width, height } }]
export function ServiceMosaic({ items, locale, className }) {
  return (
    <ul className={cn('grid grid-cols-2 gap-3 sm:grid-cols-12', className)}>
      {items.map((item, index) => (
        <li key={item.slug} className={TILE_SPANS[index] ?? FALLBACK_SPAN}>
          <Link
            to={localizePath(`/services/${item.slug}`, locale)}
            className="group relative block overflow-hidden rounded-2xl bg-ink"
          >
            <img
              src={item.image.src}
              width={item.image.width}
              height={item.image.height}
              alt=""
              loading="lazy"
              className="h-36 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 sm:h-44"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/20 to-transparent"
            />
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 text-surface sm:p-4">
              <span className="text-sm leading-snug font-semibold">{item.name}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 shrink-0 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
              />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
