import { HorizontalTree } from './holding-tree/HorizontalTree'
import { VerticalBranch } from './holding-tree/VerticalBranch'

// Only one layout is displayed at a time, so assistive tech reads the tree once.
export function HoldingTree({ root, labels, intlLocale }) {
  const props = { labels, intlLocale }

  return (
    <>
      <div className="xl:hidden">
        <VerticalBranch node={root} isRoot {...props} />
      </div>
      <div className="hidden xl:block">
        <HorizontalTree root={root} {...props} />
      </div>
    </>
  )
}
