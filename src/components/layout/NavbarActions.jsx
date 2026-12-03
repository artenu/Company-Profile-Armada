import { LogIn } from 'lucide-react'
import { Button } from '@/components/ui'
import { company } from '@/content'
import { useLocale } from '@/hooks/useLocale'
import { cn } from '@/lib/cn'
import { localizePath } from '@/lib/i18n'
import { isFilled } from '@/lib/placeholder'

// Login appears only once company.loginUrl holds a real URL (same rule as the WhatsApp button):
// a button that leads nowhere looks broken to visitors.
export function NavbarActions({ labels, stacked = false, onNavigate }) {
  const locale = useLocale()
  const buttonWidth = stacked && 'w-full'

  return (
    <div className={cn('flex gap-3 whitespace-nowrap', stacked ? 'flex-col' : 'items-center')}>
      <Button
        to={localizePath('/contact', locale)}
        variant="outline"
        onClick={onNavigate}
        className={cn(buttonWidth)}
      >
        {labels.contact}
      </Button>
      {isFilled(company.loginUrl) && (
        <Button href={company.loginUrl} variant="solid" className={cn(buttonWidth)}>
          <LogIn aria-hidden="true" className="size-4" />
          {labels.login}
        </Button>
      )}
    </div>
  )
}
