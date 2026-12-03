import { useId } from 'react'
import { Link } from 'react-router'

// `links`: [{ id, label, to }]
export function FooterLinkList({ heading, links, className }) {
  const headingId = useId()

  return (
    <nav aria-labelledby={headingId} className={className}>
      <h2 id={headingId} className="border-b border-surface/40 pb-2 font-semibold">
        {heading}
      </h2>
      <ul className="mt-4 space-y-2 text-sm">
        {links.map((link) => (
          <li key={link.id}>
            <Link to={link.to} className="text-surface/75 hover:text-surface hover:underline">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
