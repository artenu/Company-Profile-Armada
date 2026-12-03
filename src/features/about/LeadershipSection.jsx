import { Container, Heading, Section } from '@/components/ui'
import { content, leaders } from '@/content'
import { useLocale } from '@/hooks/useLocale'
import { ABOUT_SECTION_IDS } from './sectionIds'

const HEADING_ID = 'leadership-heading'

function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
}

// Until portrait photos are supplied (leaders[].photo), a monogram stands in. It is not a
// stand-in face, so nothing on the page pretends to show the person.
export function LeadershipSection() {
  const locale = useLocale()
  const { leadership } = content[locale].about

  return (
    <Section
      id={ABOUT_SECTION_IDS.leadership}
      aria-labelledby={HEADING_ID}
      className="scroll-mt-20"
    >
      <Container>
        <Heading id={HEADING_ID} title={leadership.title} intro={leadership.intro} align="center" />
        <ul className="mx-auto mt-12 grid max-w-2xl gap-8 sm:grid-cols-2">
          {leaders.map((person) => (
            <li key={person.id} className="text-center">
              <div className="mx-auto aspect-4/5 w-full max-w-60 overflow-hidden rounded-2xl bg-ink/5">
                {person.photo ? (
                  <img
                    src={person.photo.src}
                    width={person.photo.width}
                    height={person.photo.height}
                    alt={person.name}
                    loading="lazy"
                    className="size-full object-cover"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex size-full items-center justify-center text-5xl font-semibold text-ink/25"
                  >
                    {initials(person.name)}
                  </span>
                )}
              </div>
              <p className="mt-5 text-lg font-semibold">{person.name}</p>
              <p className="text-sm text-ink/70">{leadership.roles[person.role]}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
