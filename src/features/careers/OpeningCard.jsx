import { Button } from '@/components/ui'

const DATE_FORMATS = { en: 'en-GB', id: 'id-ID' }

export function OpeningCard({ opening, locale, text }) {
  const subject = encodeURIComponent(`${text.applySubject}: ${opening.title}`)
  // mailto: only offers installed apps, so people who use Gmail in the browser get their own link.
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(opening.apply_email)}&su=${subject}`
  const closesOn =
    opening.closes_on &&
    new Intl.DateTimeFormat(DATE_FORMATS[locale], { dateStyle: 'long', timeZone: 'UTC' }).format(
      new Date(opening.closes_on),
    )

  return (
    <li className="rounded-3xl border border-ink/10 p-8">
      <p className="text-sm font-semibold text-brand-dark">{opening.company}</p>
      <h3 className="mt-1 text-xl font-semibold">{opening.title}</h3>
      <p className="mt-2 text-sm text-ink/70">
        {[opening.location, text.types[opening.employment_type]].filter(Boolean).join(' · ')}
      </p>
      {closesOn && (
        <p className="mt-1 text-sm text-ink/70">
          {text.closesOn} {closesOn}
        </p>
      )}
      <p className="mt-4 leading-relaxed whitespace-pre-line text-ink/70">{opening.description}</p>
      {opening.requirements.length > 0 && (
        <>
          <h4 className="mt-4 font-semibold">{text.requirements}</h4>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-ink/70">
            {opening.requirements.map((requirement, index) => (
              <li key={index}>{requirement}</li>
            ))}
          </ul>
        </>
      )}
      <p className="mt-6 text-sm text-ink/70">
        {text.sendTo}{' '}
        <span className="font-semibold break-all text-ink">{opening.apply_email}</span>
      </p>
      <div className="mt-3 flex flex-wrap gap-3">
        <Button href={gmailUrl} target="_blank" rel="noopener noreferrer" variant="brand" withArrow>
          {text.applyGmail}
        </Button>
        <Button href={`mailto:${opening.apply_email}?subject=${subject}`} variant="outline">
          {text.apply}
        </Button>
      </div>
    </li>
  )
}
