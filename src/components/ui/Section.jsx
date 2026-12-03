import { cn } from '@/lib/cn'

const TONES = {
  default: 'bg-surface text-ink',
  muted: 'bg-ink/5 text-ink',
  dark: 'bg-ink text-surface',
}

// Single vertical rhythm for every section (PROJECT_CONTEXT §8).
export function Section({ id, tone = 'default', className, children, ...rest }) {
  return (
    <section id={id} className={cn('py-16 md:py-24', TONES[tone], className)} {...rest}>
      {children}
    </section>
  )
}
