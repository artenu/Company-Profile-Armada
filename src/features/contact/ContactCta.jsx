import { Mail, Phone } from 'lucide-react'
import { Container } from '@/components/ui'
import { company, contactImage, content } from '@/content'
import { useLocale } from '@/hooks/useLocale'
import { toMailHref, toTelHref } from '@/lib/contactLinks'

const HEADING_ID = 'contact-cta-heading'

// Compact band just above the (ink) footer: a short invitation with direct phone and email
// links, and one photo. WhatsApp joins the links once company.whatsapp holds a real number.
export function ContactCta() {
  const locale = useLocale()
  const { contactCta } = content[locale]

  const channels = [
    {
      id: 'phone',
      icon: Phone,
      label: contactCta.phoneLabel,
      value: company.phone,
      href: toTelHref(company.phone),
    },
    {
      id: 'email',
      icon: Mail,
      label: contactCta.emailLabel,
      value: company.email,
      href: toMailHref(company.email),
    },
  ]

  return (
    <section aria-labelledby={HEADING_ID} className="bg-brand-dark text-surface focus-ring-light">
      <Container className="grid items-center gap-10 py-12 md:py-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 id={HEADING_ID} className="text-3xl leading-tight font-semibold tracking-tight">
            {contactCta.title}
          </h2>
          <p className="mt-3 max-w-lg leading-relaxed text-surface/80">{contactCta.body}</p>

          <ul className="mt-8 flex flex-col gap-4 sm:flex-row sm:gap-10">
            {channels.map(({ id, icon: Icon, label, value, href }) => (
              <li key={id}>
                <a href={href} className="group flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface/10 transition-colors group-hover:bg-surface group-hover:text-brand-dark"
                  >
                    <Icon className="size-4" />
                  </span>
                  <span>
                    <span className="block text-xs text-surface/70">{label}</span>
                    <span className="block font-semibold group-hover:underline">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="overflow-hidden rounded-2xl lg:col-span-5">
          <img
            src={contactImage.src}
            width={contactImage.width}
            height={contactImage.height}
            alt={contactCta.imageAlt}
            loading="lazy"
            className="aspect-video w-full object-cover object-left"
          />
        </div>
      </Container>
    </section>
  )
}
