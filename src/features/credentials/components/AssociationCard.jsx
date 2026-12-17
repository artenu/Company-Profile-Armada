import { Carousel } from '@/components/ui'
import { cn } from '@/lib/cn'
import { MemberDocument } from './MemberDocument'

// Up to two documents sit side by side; more become a carousel that shows two at a time (one on
// phones), so the card never gets wider than two documents.
const MAX_SIDE_BY_SIDE = 2

// One association with every member company. A member with a document shows it as a thumbnail
// that opens full size; a member without one is still listed by name.
// `association`: shared/credentials.js associations[]; `documents`: its membershipDocuments
// `labels`: { membersLabel, logoAlt }, `documentLabels`: { names, goToSlide, previousSlide, nextSlide }, `viewer`: { open, close }
export function AssociationCard({
  association,
  documents,
  labels,
  documentLabels,
  viewer,
  className,
}) {
  const findDocument = (member) => documents.find((item) => item.member === member)
  const membersWithoutDocument = association.members.filter((member) => !findDocument(member))
  const cards = association.members.filter(findDocument).map((member) => {
    const { id, image } = findDocument(member)
    return (
      <MemberDocument
        key={member}
        member={member}
        image={image}
        name={documentLabels.names[id]}
        viewer={viewer}
      />
    )
  })
  const isCarousel = cards.length > MAX_SIDE_BY_SIDE

  return (
    <article
      aria-labelledby={`association-${association.id}`}
      className={cn(
        'flex min-w-0 flex-col rounded-2xl bg-surface p-6 shadow-sm ring-1 ring-ink/10',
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
      {isCarousel ? (
        <Carousel
          label={`${labels.membersLabel} — ${association.name}`}
          labels={{
            goTo: documentLabels.goToSlide,
            previous: documentLabels.previousSlide,
            next: documentLabels.nextSlide,
          }}
          itemClassName="basis-full sm:basis-1/2"
          className="mt-1"
          showArrows
        >
          {cards}
        </Carousel>
      ) : (
        <ul className={cn('mt-3 grid gap-4', cards.length === 2 && 'sm:grid-cols-2')}>
          {cards.map((card) => (
            <li key={card.key}>{card}</li>
          ))}
        </ul>
      )}

      {membersWithoutDocument.length > 0 && (
        <ul className="mt-4 grid gap-4">
          {membersWithoutDocument.map((member) => (
            <li
              key={member}
              className="rounded-xl bg-ink/5 px-4 py-3 text-sm font-semibold text-ink"
            >
              {member}
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}
