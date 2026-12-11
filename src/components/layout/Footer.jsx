import { Link } from 'react-router'
import logo from '@/assets/images/brand/logo-armada-light.png'
import { Container } from '@/components/ui'
import { company, content } from '@/content'
import { useLocale } from '@/hooks/useLocale'
import { localizePath } from '@/lib/i18n'
import { FooterContact } from './FooterContact'
import { FooterLinkList } from './FooterLinkList'
import { FooterSocial } from './FooterSocial'

const LOGO_WIDTH = 540
const LOGO_HEIGHT = 133

export function Footer() {
  const locale = useLocale()
  const { footer, navigation, services } = content[locale]
  const year = new Date().getFullYear()

  // Same pages as the header menu, plus submenu pages marked `inFooter` (Credentials) and the
  // Contact page (a button in the header).
  const menuLinks = [
    ...navigation.main,
    ...navigation.main.flatMap((item) => item.children ?? []).filter((child) => child.inFooter),
  ]
    .map((item) => ({ id: item.id, label: item.label, to: localizePath(item.path, locale) }))
    .concat({
      id: 'contact',
      label: navigation.actions.contact,
      to: localizePath('/contact', locale),
    })
  const serviceLinks = services.items.map((item) => ({
    id: item.slug,
    label: item.name,
    to: localizePath(`/services/${item.slug}`, locale),
  }))

  return (
    <footer className="bg-ink text-surface focus-ring-light">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-10 sm:col-span-2 lg:col-span-4">
          <Link to={localizePath('/', locale)} className="self-start">
            <img
              src={logo}
              alt={company.name}
              width={LOGO_WIDTH}
              height={LOGO_HEIGHT}
              loading="lazy"
              className="h-12 w-auto md:h-14"
            />
          </Link>
          <FooterSocial heading={footer.followUs} label={footer.socialLabel} />
        </div>

        <FooterLinkList heading={footer.menuHeading} links={menuLinks} className="lg:col-span-2" />
        <FooterLinkList
          heading={footer.servicesHeading}
          links={serviceLinks}
          className="lg:col-span-2"
        />
        <FooterContact labels={footer} className="sm:col-span-2 lg:col-span-4" />
      </Container>

      <div className="border-t border-surface/10">
        <Container className="py-6 text-sm text-surface/70">
          © {year} {company.name}. {footer.rights}
        </Container>
      </div>
    </footer>
  )
}
