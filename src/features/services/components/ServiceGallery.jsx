import { Carousel } from '@/components/ui'

// `photos`: [{ id, src, width, height, alt, caption }]
// `labels`: { region, goTo }
export function ServiceGallery({ photos, labels, className }) {
  return (
    <Carousel
      label={labels.region}
      labels={{ goTo: labels.goTo }}
      itemClassName="basis-4/5 sm:basis-1/2 lg:basis-1/3"
      className={className}
    >
      {photos.map((photo) => (
        <figure key={photo.id} className="w-full">
          <div className="overflow-hidden rounded-xl bg-ink/5">
            <img
              src={photo.src}
              width={photo.width}
              height={photo.height}
              alt={photo.alt}
              loading="lazy"
              className="aspect-3/2 w-full object-cover"
            />
          </div>
          <figcaption className="mt-3 text-sm leading-relaxed text-ink/70">
            {photo.caption}
          </figcaption>
        </figure>
      ))}
    </Carousel>
  )
}
