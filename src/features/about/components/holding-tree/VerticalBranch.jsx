import { cn } from '@/lib/cn'
import { OrgNode } from './OrgNode'
import { SubsidiaryList } from './SubsidiaryList'

// Below xl, branches form an indented list with a rail on the left.
export function VerticalBranch({ node, isRoot, ...props }) {
  return (
    <>
      <OrgNode node={node} isRoot={isRoot} align="start" {...props} />
      {node.children?.length === 2 && (
        <div className="hidden sm:block">
          <SubsidiaryList nodes={node.children} {...props} />
        </div>
      )}
      {node.children && (
        <ul
          className={cn(
            'mt-3 ml-4 space-y-3 border-l-2 border-ink/20 pl-5',
            node.children.length === 2 && 'sm:hidden',
          )}
        >
          {node.children.map((child) => (
            <li
              key={child.id}
              className="relative before:absolute before:top-8 before:-left-5 before:w-5 before:border-t-2 before:border-ink/20"
            >
              <VerticalBranch node={child} {...props} />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
