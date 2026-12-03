import { formatPercent } from '@/lib/format'
import { cn } from '@/lib/cn'

// node: { id, name, code, role, ownership?, region?, children? }
export function OrgNode({ node, labels, intlLocale, isRoot, align = 'center', className }) {
  const role = node.region
    ? `${labels.roles[node.role]} ${labels.regionPreposition} ${node.region}`
    : labels.roles[node.role]

  return (
    <div
      className={cn(
        'flex flex-col rounded-xl px-4 py-3',
        align === 'center' && 'text-center',
        isRoot ? 'bg-ink text-surface' : 'bg-surface shadow-sm ring-1 ring-ink/10',
        className,
      )}
    >
      <p className="text-sm leading-snug font-bold">{node.name}</p>
      {node.code && <p className="mt-0.5 text-xs font-semibold opacity-70">({node.code})</p>}
      <p
        className={cn(
          'mt-1 text-xs',
          isRoot ? 'text-surface/75' : 'text-ink/70',
          node.ownership && 'mb-3',
        )}
      >
        {role}
      </p>
      {node.ownership && (
        <p className="mt-auto border-t border-ink/10 pt-2 text-xs font-bold text-brand-dark">
          <span className="sr-only">{labels.ownershipLabel}: </span>
          {formatPercent(node.ownership, intlLocale)}
        </p>
      )}
    </div>
  )
}
