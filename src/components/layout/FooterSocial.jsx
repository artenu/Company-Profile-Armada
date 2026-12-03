import { company } from '@/content'
import { SocialIcon } from './SocialIcon'

// Every account uses the same handle (company.socialHandle), shown once under the heading.
export function FooterSocial({ heading, label }) {
  return (
    <div>
      <p className="text-sm">{heading}</p>
      <p className="mt-1 text-sm font-semibold">@{company.socialHandle}</p>
      <ul aria-label={label} className="mt-4 flex flex-wrap items-center gap-3">
        {company.social.map(({ id, label: name, url }) => (
          <li key={id}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} @${company.socialHandle}`}
              className="flex size-11 items-center justify-center rounded-full border border-surface/30 text-surface transition-colors hover:border-surface hover:bg-surface hover:text-ink"
            >
              <SocialIcon id={id} className="size-5" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
