import { ZoomableImage } from './ZoomableImage'

// A member company's document: a thumbnail that opens full size, with the company and document
// name below it. `viewer`: { open, close }
export function MemberDocument({ member, image, name, viewer }) {
  return (
    <div className="w-full">
      <ZoomableImage
        image={image}
        alt={`${name} — ${member}`}
        labels={viewer}
        className="aspect-4/3 overflow-hidden rounded-xl bg-white ring-1 ring-ink/10"
        imageClassName="size-full object-contain motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
      />
      <p className="mt-3 text-sm">
        <span className="block font-semibold text-ink">{member}</span>
        <span className="block text-ink/70">{name}</span>
      </p>
    </div>
  )
}
