import { Button } from '@/components/ui'
import { useLocale } from '@/hooks/useLocale'
import { localizePath } from '@/lib/i18n'

// Text between single asterisks is shown in italics, e.g. "metode *truck lossing*" (used for
// foreign terms, as in the supplied articles). Anything else is plain text.
function withEmphasis(text) {
  return text
    .split(/\*([^*]+)\*/)
    .map((part, index) => (index % 2 === 1 ? <em key={index}>{part}</em> : part))
}

// A body block is a paragraph, a section heading, a bulleted list, or a pair of links.
export function ArticleBody({ blocks }) {
  const locale = useLocale()

  return (
    <div className="mt-6 space-y-5 leading-relaxed text-ink/80">
      {blocks.map((block, index) => {
        if (typeof block === 'string') return <p key={index}>{withEmphasis(block)}</p>

        if (block.heading) {
          return (
            <h2 key={index} className="pt-3 text-2xl font-semibold text-ink">
              {block.heading}
            </h2>
          )
        }

        if (block.actions) {
          return (
            <div key={index} className="flex flex-wrap gap-3 pt-2">
              {block.actions.map((action, actionIndex) => (
                <Button
                  key={action.to}
                  to={localizePath(action.to, locale)}
                  variant={actionIndex === 0 ? 'brand' : 'outline'}
                >
                  {action.label}
                </Button>
              ))}
            </div>
          )
        }

        return (
          <ul key={index} className="list-disc space-y-3 pl-6 marker:text-brand">
            {/* A point's bold start ("Shipping Agency:") is optional in the CMS. */}
            {block.list.map((point, pointIndex) => (
              <li key={pointIndex}>
                {point.lead && (
                  <>
                    <strong className="font-semibold text-ink">
                      {withEmphasis(point.lead)}
                    </strong>{' '}
                  </>
                )}
                {withEmphasis(point.text)}
              </li>
            ))}
          </ul>
        )
      })}
    </div>
  )
}
