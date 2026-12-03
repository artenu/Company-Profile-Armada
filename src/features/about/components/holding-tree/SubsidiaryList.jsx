import { cn } from '@/lib/cn'
import { OrgNode } from './OrgNode'

// GSN's subsidiaries sit side by side, connected to their parent.
export function SubsidiaryList({ nodes, wide = false, ...props }) {
  return (
    <ul
      className={cn(
        'relative mt-3 grid grid-cols-2 gap-4 pt-8 before:absolute before:top-4 before:inset-x-pair-centers before:border-t-2 before:border-ink/20 after:absolute after:-top-3 after:left-1/2 after:h-7 after:border-l-2 after:border-ink/20',
        wide && 'left-1/2 w-tree-column-pair -translate-x-1/2',
      )}
    >
      {nodes.map((child) => (
        <li
          key={child.id}
          className="relative before:absolute before:-top-4 before:left-1/2 before:h-4 before:border-l-2 before:border-ink/20"
        >
          <OrgNode
            node={child}
            align={wide ? 'center' : 'start'}
            className="h-40 w-full"
            {...props}
          />
        </li>
      ))}
    </ul>
  )
}
