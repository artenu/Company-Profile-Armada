import { cn } from '@/lib/cn'
import { OrgNode } from './OrgNode'
import { SubsidiaryList } from './SubsidiaryList'

// At xl widths, four equal cards sit below the holding company.
export function HorizontalTree({ root, ...props }) {
  return (
    <div className="flex flex-col items-center">
      <div className="w-tree-column">
        <OrgNode node={root} isRoot className="h-40 justify-center" {...props} />
      </div>
      <ul className="relative flex w-full pt-8 before:absolute before:top-0 before:left-1/2 before:h-8 before:border-l-2 before:border-ink/20">
        {root.children.map((child) => (
          <li
            key={child.id}
            className={cn(
              'relative min-w-0 flex-1 px-2 pt-8',
              'before:absolute before:top-0 before:right-1/2 before:w-1/2 before:border-t-2 before:border-ink/20',
              'after:absolute after:top-0 after:left-1/2 after:h-8 after:w-1/2 after:border-t-2 after:border-l-2 after:border-ink/20',
              'first:before:border-t-0 last:after:border-t-0',
            )}
          >
            <OrgNode node={child} className="h-40 w-full" {...props} />
            {child.children && <SubsidiaryList nodes={child.children} wide {...props} />}
          </li>
        ))}
      </ul>
    </div>
  )
}
