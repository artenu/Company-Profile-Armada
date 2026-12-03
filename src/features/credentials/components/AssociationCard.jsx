import { cn } from '@/lib/cn'
import { ZoomableImage } from './ZoomableImage'

// Up to three documents side by side; more wrap to new rows of three.
const DOCUMENT_COLUMNS = { 1: '', 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-2 lg:grid-cols-3' }

// One association with every member company. A member with a document shows it as a thumbnail
// that opens full size; a member without one is still listed by name.
// `association`: shared/credentials.js associations[]; `documents`: its membershipDocuments
// `labels`: { membersLabel, logoAlt }, `documentLabels`: { names }, `viewer`: { open, close }
export function AssociationCard({
  association,
  documents,
  labels,
  documentLabels,
  viewer,
  className,
}) {
  const columns = DOCUMENT_COLUMNS[Math.min(documents.length, 3)] ?? ''

  return (
    <article
      aria-labelledby={`association-${association.id}`}
      className={cn(
        'flex flex-col rounded-2xl bg-surface p-6 shadow-sm ring-1 ring-ink/10',
        className,
      )}
    >
      <div className="flex items-center gap-4">
        <div className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-white p-2 ring-1 ring-ink/10">
          <img
            src={association.logo.src}
            width={association.logo.width}
            height={association.logo.height}
            alt={labels.logoAlt[association.id]}
            loading="lazy"
            className="size-full object-contain"
          />
        </div>
        <div className="min-w-0">
          <h3 id={`association-${association.id}`} className="text-xl font-semibold text-ink">
            {association.name}
          </h3>
          <p className="text-sm text-ink/70">{association.fullName}</p>
        </div>
      </div>

      <p className="mt-6 text-xs font-bold tracking-widest text-ink/70 uppercase">
        {labels.membersLabel}
      </p>
      <ul className={cn('mt-3 grid gap-4', columns)}>
        {association.members.map((member) => {
          const document = documents.find((item) => item.member === member)

          if (!document) {
            return (
              <li
                key={member}
                className="col-span-full rounded-xl bg-ink/5 px-4 py-3 text-sm font-semibold text-ink"
              >
                {member}
              </li>
            )
          }

          const documentName = documentLabels.names[document.id]
          return (
            <li key={member}>
              <ZoomableImage
                image={document.image}
                alt={`${documentName} — ${member}`}
                labels={viewer}
                className="aspect-4/3 overflow-hidden rounded-xl bg-white ring-1 ring-ink/10"
                imageClassName="size-full object-contain motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
              />
              <p className="mt-3 text-sm">
                <span className="block font-semibold text-ink">{member}</span>
                <span className="block text-ink/70">{documentName}</span>
              </p>
            </li>
          )
        })}
      </ul>
    </article>
  )
}
