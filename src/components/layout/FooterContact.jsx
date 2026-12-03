import { Mail, MapPin, Phone } from 'lucide-react'
import { AddressLines } from '@/components/ui'
import { company } from '@/content'
import { toMailHref, toTelHref } from '@/lib/contactLinks'

// Each office address is its own entry, with its own pin.
function buildContactItems(labels) {
  return [
    ...company.addresses.map((address) => ({
      id: `address-${address.id}`,
      icon: MapPin,
      label: labels.addressLabel,
      value: <AddressLines lines={address.lines} />,
    })),
    {
      id: 'phone',
      icon: Phone,
      label: labels.phoneLabel,
      value: company.phone,
      href: toTelHref(company.phone),
    },
    {
      id: 'email',
      icon: Mail,
      label: labels.emailLabel,
      value: company.email,
      href: toMailHref(company.email),
    },
  ]
}

export function FooterContact({ labels, className }) {
  return (
    <div className={className}>
      <h2 className="border-b border-surface/40 pb-2 font-semibold">{labels.contactHeading}</h2>
      <dl className="mt-4 space-y-5 text-sm">
        {buildContactItems(labels).map(({ id, icon: Icon, label, value, href }) => (
          <div key={id}>
            <dt className="sr-only">{label}</dt>
            <dd className="flex gap-3 text-surface/85">
              <Icon aria-hidden="true" className="size-5 shrink-0 text-brand" />
              {href ? (
                <a href={href} className="underline-offset-4 hover:underline">
                  {value}
                </a>
              ) : (
                value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
