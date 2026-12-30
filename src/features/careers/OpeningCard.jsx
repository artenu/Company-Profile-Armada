import { ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui'
import { parseDescription, parseItem } from './jobText'

const DATE_FORMATS = { en: 'en-GB', id: 'id-ID' }

function JobList({ items }) {
  return (
    <ul className="list-disc space-y-3 pl-5 marker:text-brand">
      {items.map(({ topic, text }, index) => (
        <li key={index} className="pl-1">
          {topic && <strong className="font-semibold text-ink">{topic}: </strong>}
          {text}
        </li>
      ))}
    </ul>
  )
}

// One opening as a row that expands in place, so long texts don't fill the page.
export function OpeningCard({ opening, locale, text }) {
  const subject = encodeURIComponent(`${text.applySubject}: ${opening.title}`)
  // mailto: only offers installed apps, so people who use Gmail in the browser get their own link.
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(opening.apply_email)}&su=${subject}`
  const closesOn =
    opening.closes_on &&
    new Intl.DateTimeFormat(DATE_FORMATS[locale], { dateStyle: 'long', timeZone: 'UTC' }).format(
      new Date(opening.closes_on),
    )
  const meta = [
    opening.location,
    text.types[opening.employment_type],
    closesOn && `${text.closesOn} ${closesOn}`,
  ]

  return (
    <li>
      <details className="group rounded-3xl border border-ink/10 transition-colors open:border-ink/25 hover:border-ink/25">
        <summary className="flex cursor-pointer list-none flex-col gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between md:px-8 [&::-webkit-details-marker]:hidden">
          <div>
            <p className="text-sm font-semibold text-brand-dark">{opening.company}</p>
            <h3 className="mt-1 text-xl font-semibold">{opening.title}</h3>
            <p className="mt-2 text-sm text-ink/70">{meta.filter(Boolean).join(' · ')}</p>
          </div>
          <span className="flex shrink-0 items-center gap-2 text-sm font-semibold">
            <span className="group-open:hidden">{text.viewDetails}</span>
            <span className="hidden group-open:inline">{text.hideDetails}</span>
            <ChevronDown
              aria-hidden="true"
              className="size-5 transition-transform group-open:rotate-180 motion-reduce:transition-none"
            />
          </span>
        </summary>
        <div className="mx-6 border-t border-ink/10 py-6 md:mx-8 md:py-8">
          <div className="grid gap-8 leading-relaxed text-ink/70 lg:grid-cols-2 lg:gap-12">
            <div>
              <h4 className="font-semibold text-ink">{text.about}</h4>
              <div className="mt-4 space-y-3">
                {parseDescription(opening.description).map((block, index) =>
                  block.items ? (
                    <JobList key={index} items={block.items} />
                  ) : (
                    <p key={index}>{block.text}</p>
                  ),
                )}
              </div>
            </div>
            {opening.requirements.length > 0 && (
              <div>
                <h4 className="mb-4 font-semibold text-ink">{text.requirements}</h4>
                <JobList items={opening.requirements.map(parseItem)} />
              </div>
            )}
          </div>
          <div className="mt-8 border-t border-ink/10 pt-6">
            <p className="text-sm text-ink/70">
              {text.sendTo}{' '}
              <span className="font-semibold break-all text-ink">{opening.apply_email}</span>
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              <Button
                href={gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="brand"
                withArrow
              >
                {text.applyGmail}
              </Button>
              <Button href={`mailto:${opening.apply_email}?subject=${subject}`} variant="outline">
                {text.apply}
              </Button>
            </div>
          </div>
        </div>
      </details>
    </li>
  )
}
