import { services } from './services'

export const navigation = {
  main: [
    { id: 'home', label: 'Home', path: '/' },
    {
      id: 'about',
      label: 'About Us',
      path: '/about',
      // The hashes are the section ids on /about (features/about/sectionIds.js).
      children: [
        { id: 'story', label: 'Our Story', path: '/about#our-story' },
        { id: 'milestones', label: 'Milestones', path: '/about#milestones' },
        { id: 'leadership', label: 'Leadership', path: '/about#leadership' },
        { id: 'holding', label: 'Holding Structure', path: '/about#holding-structure' },
      ],
    },
    {
      id: 'services',
      label: 'Services',
      path: '/services',
      // Every service, in the order and with the names of services.js.
      children: services.items.map(({ slug, name }) => ({
        id: slug,
        label: name,
        path: `/services/${slug}`,
      })),
    },
    { id: 'network', label: 'Network', path: '/network' },
    { id: 'news', label: 'Insights', path: '/news' },
    { id: 'credentials', label: 'Credentials', path: '/credential' },
    // Careers (/careers) is left out until HR supplies openings; the page and its URL still exist.
    // To show it again: { id: 'careers', label: 'Careers', path: '/careers' },
  ],
  actions: {
    contact: 'Contact Us',
    login: 'Login',
  },
  mainLabel: 'Main navigation',
  homeLabel: 'Home page',
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  // Name of the button that opens a submenu; {label} is the menu item, e.g. "About Us".
  submenuToggle: '{label} submenu',
  languageLabel: 'Choose language',
  skipToContent: 'Skip to main content',
}
