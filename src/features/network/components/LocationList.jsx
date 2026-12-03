import { MapPin } from 'lucide-react'

// Compact list for the Home network section.
// `locations`: [{ id, region, sites: [] }] from getLocations().
export function LocationList({ heading, locations }) {
  return (
    <div>
      <h3 className="text-sm font-bold tracking-wide uppercase">{heading}</h3>
      <ul className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2">
        {locations.map((location) => (
          <li key={location.id} className="group flex gap-3">
            <MapPin
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0 text-brand motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-y-0.5"
            />
            <div>
              <p className="font-semibold transition-colors duration-200 group-hover:text-brand-dark">
                {location.region}
              </p>
              <p className="text-sm text-ink/70">{location.sites.join(', ')}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
