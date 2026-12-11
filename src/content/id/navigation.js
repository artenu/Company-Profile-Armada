import { services } from './services'

export const navigation = {
  main: [
    { id: 'home', label: 'Beranda', path: '/' },
    {
      id: 'about',
      label: 'Tentang Kami',
      path: '/about',
      // Hash = id section di /about (features/about/sectionIds.js).
      children: [
        { id: 'story', label: 'Kisah Kami', path: '/about#our-story' },
        { id: 'milestones', label: 'Tonggak Sejarah', path: '/about#milestones' },
        { id: 'leadership', label: 'Kepemimpinan', path: '/about#leadership' },
        { id: 'holding', label: 'Struktur Holding', path: '/about#holding-structure' },
        // Halaman tersendiri, bukan section di /about. `inFooter`: juga ada di menu footer.
        { id: 'credentials', label: 'Kredensial', path: '/credential', inFooter: true },
      ],
    },
    {
      id: 'services',
      label: 'Layanan',
      path: '/services',
      // Semua layanan, dengan urutan dan nama dari services.js.
      children: services.items.map(({ slug, name }) => ({
        id: slug,
        label: name,
        path: `/services/${slug}`,
      })),
    },
    { id: 'network', label: 'Jaringan', path: '/network' },
    { id: 'news', label: 'Insights', path: '/news' },
    { id: 'careers', label: 'Karier', path: '/careers' },
  ],
  actions: {
    contact: 'Hubungi Kami',
    login: 'Masuk',
  },
  mainLabel: 'Navigasi utama',
  homeLabel: 'Halaman beranda',
  menuOpen: 'Buka menu',
  menuClose: 'Tutup menu',
  // Nama tombol pembuka submenu; {label} = item menu, mis. "Tentang Kami".
  submenuToggle: 'Submenu {label}',
  languageLabel: 'Pilih bahasa',
  skipToContent: 'Langsung ke konten utama',
}
