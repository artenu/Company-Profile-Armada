import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { AddressLines, Button } from '@/components/ui'
import { company } from '@/content'
import { toMailHref, toTelHref, toWhatsAppHref } from '@/lib/contactLinks'
import { isFilled } from '@/lib/placeholder'

// Addresses, phone and email as cards; the WhatsApp button appears once a real number is set in
// content/shared/company.js.
export function ContactDetails({ labels }) {
  const items = [
    {
      id: 'address',
      icon: MapPin,
      label: labels.address,
      // Both offices in one card, separated by a rule.
      value: (
        <div className="divide-y divide-ink/10">
          {company.addresses.map((address) => (
            <AddressLines
              key={address.id}
              lines={address.lines}
              className="py-3 first:pt-0 last:pb-0"
            />
          ))}
        </div>
      ),
    },
    {
      id: 'phone',
      icon: Phone,
      label: labels.phone,
      value: company.phone,
      href: toTelHref(company.phone),
    },
    {
      id: 'email',
      icon: Mail,
      label: labels.email,
      value: company.email,
      href: toMailHref(company.email),
    },
  ]

  return (
    <div>
      <h2 className="sr-only">{labels.heading}</h2>
      <dl className="space-y-4">
        {items.map(({ id, icon: Icon, label, value, href }) => (
          <div
            key={id}
            className="flex gap-4 rounded-2xl bg-surface p-6 shadow-sm ring-1 ring-ink/5"
          >
            <span
              aria-hidden="true"
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-dark/10 text-brand-dark"
            >
              <Icon className="size-5" />
            </span>
            <div className="min-w-0">
              <dt className="font-bold">{label}</dt>
              <dd className="mt-1 text-sm leading-relaxed break-words text-ink/70">
                {href ? (
                  <a href={href} className="hover:text-brand-dark hover:underline">
                    {value}
                  </a>
                ) : (
                  value
                )}
              </dd>
            </div>
          </div>
        ))}
      </dl>
      {isFilled(company.whatsapp) && (
        <Button
          href={toWhatsAppHref(company.whatsapp)}
          variant="brand"
          className="mt-4 w-full py-3.5"
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle aria-hidden="true" className="size-4" />
          {labels.whatsapp}
        </Button>
      )}
    </div>
  )
}
