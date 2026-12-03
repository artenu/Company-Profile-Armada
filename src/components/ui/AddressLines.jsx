import { cn } from '@/lib/cn'

// One postal address, one line per row, exactly as written in content/shared/company.js.
// `lines`: string[]
export function AddressLines({ lines, className }) {
  return (
    <address className={cn('not-italic', className)}>
      {lines.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </address>
  )
}
