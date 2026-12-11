// Data that does not change between languages.

// Every social account uses this handle.
const SOCIAL_HANDLE = 'armadagroupid'

// The CMS (armada-cms) serves its admin sign-in page at /login on the same address as its API.
// CMS_API_URL comes from .env.local or the CI build (vite.config.js); without it the Login button
// stays hidden (components/layout/NavbarActions.jsx).
const CMS_URL = import.meta.env.CMS_API_URL?.trim().replace(/\/+$/, '')

export const company = {
  name: 'PT Armada Logistik Indonesia',
  // The live website: makes site paths absolute where other sites read them (og:image).
  siteUrl: 'https://armada.co.id',
  // Office addresses, in display order. Each one is a list of lines, shown exactly as written.
  addresses: [
    {
      id: 'perjuangan',
      lines: ['Jl Perjuangan 11 F, Kebon Jeruk,', 'Jakarta, 11530,', 'Indonesia'],
    },
    {
      id: 'grand-slipi',
      lines: [
        'Grand Slipi Tower Lt 5 Unit F',
        'JL Let Jend S Parman Kav 22-44',
        'Palmerah, Jakarta, 11480',
        'Indonesia',
      ],
    },
  ],
  phone: '+62 878-5277-7080',
  whatsapp: '[ISI: nomor WhatsApp, format 62xxxxxxxxxx]',
  email: 'admin@armada.co.id',
  loginUrl: CMS_URL ? `${CMS_URL}/login` : '[ISI: CMS_API_URL]',
  socialHandle: SOCIAL_HANDLE,
  // `id` picks the icon in components/layout/SocialIcon.jsx. URLs follow each platform's
  // standard profile format for the handle above, except Facebook, whose page name differs.
  social: [
    { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/Armadagrupid/' },
    { id: 'instagram', label: 'Instagram', url: `https://www.instagram.com/${SOCIAL_HANDLE}` },
    { id: 'threads', label: 'Threads', url: `https://www.threads.com/@${SOCIAL_HANDLE}` },
    { id: 'tiktok', label: 'TikTok', url: `https://www.tiktok.com/@${SOCIAL_HANDLE}` },
    { id: 'youtube', label: 'YouTube', url: `https://www.youtube.com/@${SOCIAL_HANDLE}` },
    { id: 'x', label: 'X', url: `https://x.com/${SOCIAL_HANDLE}` },
  ],
}
