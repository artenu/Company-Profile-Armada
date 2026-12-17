# Project Context — Website Company Profile PT Armada Logistik Indonesia

Dokumen ini adalah sumber acuan utama untuk setiap pekerjaan di project ini.
Semua kode, struktur, dan konten **wajib** mengikuti aturan di bawah. Jika ada
permintaan yang bertentangan dengan dokumen ini, tanyakan dulu sebelum mengerjakan.

---

## 1. Ringkasan Proyek

- **Perusahaan:** PT Armada Logistik Indonesia — Jasa Pengurusan Transportasi (JPT), fokus trucking container.
- **Tujuan website:** calon klien B2B (importir, eksportir, freight forwarder) cepat memahami layanan, area cakupan, armada, dan cara menghubungi.
- **Jenis aplikasi:** website statis multi-halaman (SPA + prerender), tanpa backend sendiri. Artikel Insights dikelola di CMS terpisah (`armada-cms`, diputuskan 2026-12-08) dan diunduh saat build, jadi website tetap statis (lihat §9 News). Kontak lewat link WhatsApp, telepon, email, dan form di `/contact` yang dikirim lewat layanan formulir Web3Forms ke `admin@armada.co.id` (disetujui klien 2026-11-23; satu-satunya layanan pihak ketiga yang menerima data pengunjung).
- **Prioritas utama:** fondasi yang kuat dan **mudah di-maintain** jangka panjang. Kecepatan menulis kode bukan prioritas; kejelasan struktur adalah prioritas.

### Halaman

| Route | Halaman | Isi utama |
|---|---|---|
| `/` | Home | Hero (slideshow foto), ringkasan layanan, cuplikan network, insight terbaru, sertifikasi, asosiasi, CTA kontak |
| `/about` | About | Pengantar perusahaan ("Our Story", teks), milestones 2013–2024, leadership, struktur holding |
| `/services` | Services | Kolase foto, kartu semua layanan (satu grid, setiap layanan sekali). Galeri ada di halaman detail |
| `/services/:slug` | Service Detail | Intro + foto utama, galeri, "Explore our other services" |
| `/network` | Network | Peta + kartu lokasi bernomor, Integrated Services per perusahaan |
| `/news` | Insights | Artikel unggulan (`featured: true`) + daftar artikel lain |
| `/news/:slug` | News Detail | Isi artikel + insight lainnya |
| `/credential` | Credentials | Judul halaman (h1), lalu sertifikasi (sertifikat halal perusahaan + sertifikat staf, carousel) dan keanggotaan asosiasi (h2). Semua asosiasi tampil sekaligus dalam satu baris di desktop; asosiasi dengan lebih dari 2 dokumen (APBMI) memakai carousel (2 terlihat, 1 di HP); dokumen bisa diperbesar |
| `/contact` | Contact | Kartu alamat/telepon/email, tombol WhatsApp, form kontak (Web3Forms) |
| `/careers` | Careers | Halaman karier umum (2026-12-09): header foto tim pelabuhan, bidang kerja (6 kartu, sesuai layanan), "Mengapa Armada" (3 poin yang merujuk ke milestones, network, credentials), dan pernyataan jujur bahwa belum ada lowongan + tombol ke /contact. Tidak ada posisi, tunjangan, atau cara melamar karangan |
| `*` | 404 | Halaman tidak ditemukan |

**Dua bahasa (diputuskan 2026-11-13):** Inggris adalah default tanpa prefix (`/about`),
Bahasa Indonesia memakai prefix `/id` (`/id/about`). Slug sama untuk kedua bahasa. Bahasa aktif
dibaca dari URL lewat `hooks/useLocale.js`; helper path ada di `lib/i18n.js`.

**Kontak (diubah 2026-11-13, mengikuti desain):** ada halaman `/contact`. Informasi kontak juga
ada di **Footer** (semua halaman; menu footer juga memuat tautan ke `/contact`) dan section **Contact CTA** di Home.

**Form kontak (diubah 2026-11-23, sebelumnya `mailto:`):** pesan dikirim langsung dari browser
ke API **Web3Forms** (`features/contact/lib/sendInquiry.js`), yang meneruskannya ke
`admin@armada.co.id`; balasan ke email notifikasi langsung menuju pengunjung (`replyto`). Access
key ada di file itu dan memang publik (hanya bisa mengirim ke alamat tersebut). Paket gratis
±250 pesan/bulan; kuota dan pengaturan dikelola dari inbox `admin@armada.co.id`. Ada honeypot
`botcheck` untuk bot. Saat mengirim tombol nonaktif ("Mengirim…"); berhasil → formulir
dikosongkan dan muncul modal konfirmasi (`components/SentDialog.jsx`, `<dialog>` native, menyebut
nama dan email pengirim); gagal → isi formulir tetap ada dan muncul email serta
telepon sebagai jalur lain. Tidak ada library tambahan (pakai `fetch`).

Urutan menu navbar: Home · About Us · Services · Network · Insights · Careers (menu
"Insights" mengarah ke route `/news`). **About Us** punya submenu ke section di `/about`: Our Story
(`#our-story`), Milestones (`#milestones`), Leadership (`#leadership`), Holding Structure
(`#holding-structure`), dan **Credentials** (`/credential`, halaman tersendiri; `About Us` ikut tersorot saat
di /credential). **Services** punya submenu ke ketujuh halaman `/services/:slug`; daftarnya
diambil otomatis dari `content/<locale>/services.js` (nama dan urutan sama). Di desktop berupa
dropdown (`NavDropdown`), di menu mobile berupa daftar menjorok. Id section About ada di
`features/about/sectionIds.js` dan menjadi bagian URL publik. Menu footer = item utama navbar +
submenu yang diberi `inFooter: true` (Credentials) + Contact. Di kanan navbar: pilihan bahasa
(ID · EN), tombol **Contact Us** (ke `/contact`), dan tombol **Login** yang membuka halaman admin
CMS (`<CMS_API_URL>/login`). URL-nya dibentuk saat build dari `CMS_API_URL` (`.env.local`, atau
variable GitHub di CI; diteruskan ke bundle lewat `envPrefix` di `vite.config.js`); tanpa nilai itu
tombol Login disembunyikan. Tombol **WhatsApp** baru tampil setelah `whatsapp` di
`content/shared/company.js` diisi (lihat `lib/placeholder.js`).

**Aturan placeholder (2026-11-17):** teks `[ISI: ...]` tidak boleh sampai ke pengunjung. Elemen
yang datanya belum ada disembunyikan atau diganti pernyataan jujur, bukan data karangan. Artikel
yang `body`-nya masih kosong tampil sebagai ringkasan tanpa tautan "Read more"; halamannya tetap
ada di URL yang sama, diberi catatan "sedang disiapkan" dan `noindex` sampai isinya ditulis.

---

## 2. Prinsip Maintainability (Wajib)

1. **Satu file, satu tanggung jawab.** Jika sebuah file mengerjakan dua hal, pecah.
2. **Tidak ada kode menumpuk.** Komponen > ~150 baris atau JSX bersarang > 4 level → pecah menjadi sub-komponen.
3. **Konten terpisah dari UI.** Teks dan data tidak boleh di-hardcode di JSX; semuanya di `src/content/`.
4. **Ketergantungan satu arah.** Lihat bagian 5. Pelanggaran arah import dianggap bug.
5. **Jangan abstraksi terlalu dini (rule of three).** Komponen bersama baru dibuat setelah pola yang sama muncul di 3 tempat. Sebelum itu, biarkan lokal di feature.
6. **Eksplisit lebih baik dari pintar.** Hindari trik, magic string, dan abstraksi generik yang sulit dibaca.
7. **Perubahan kecil, terlokalisasi.** Mengubah satu section tidak boleh memaksa perubahan di banyak folder.
8. **Tidak ada dependency baru tanpa alasan tertulis dan persetujuan.**

---

## 3. Stack

| Kebutuhan | Pilihan | Catatan |
|---|---|---|
| Build tool | Vite | |
| UI | React (JSX) | Function component + hooks saja |
| Styling | Tailwind CSS v4 | Token di `@theme` (CSS-first config) |
| Routing | React Router | Route didefinisikan terpusat di `src/app/router.jsx` |
| Utilitas class | `clsx` + `tailwind-merge` → `cn()` | Di `src/lib/cn.js` |
| Head / SEO | Komponen `Seo` di `components/layout` | Title, description, OG per halaman |
| Lint | ESLint (flat config) + `eslint-plugin-react-hooks` + aturan boundaries | Lihat bagian 5 |
| Format | Prettier + `prettier-plugin-tailwindcss` | Urutan class otomatis |
| Alias | `@/` → `src/` | Diatur di `vite.config.js` dan `jsconfig.json` (ESLint memakai `eslint/alias-resolver.cjs`) |
| Ikon | `lucide-react` | Disetujui 2026-11-13. Satu-satunya set ikon |
| Font | `@fontsource/montserrat` | Disetujui 2026-11-13. Montserrat self-hosted (sesuai desain), hanya weight 400/500/600/700, subset dimuat per `unicode-range` (±19 KB per weight latin) |

Dependency lain (animasi, form library, ikon, dsb.) **harus diusulkan dulu** beserta alasan dan ukuran bundle-nya.

---

## 4. Struktur Folder

```
armada-company-profile/
├── public/                  # file statis yang disalin apa adanya (favicon, robots.txt, .htaccess)
├── design-source/           # file desain MENTAH — di-.gitignore, lihat "Aset gambar" di bawah
├── scripts/
│   └── prerender.js         # menulis HTML statis per route setelah build
├── eslint/
│   └── alias-resolver.cjs   # resolver alias @/ untuk aturan boundaries
├── src/
│   ├── app/                 # wiring aplikasi — TIDAK berisi UI halaman
│   │   ├── App.jsx
│   │   └── router.jsx       # satu-satunya tempat definisi route
│   │
│   ├── pages/               # 1 file per route; hanya MENYUSUN section dari features
│   │   ├── HomePage.jsx
│   │   ├── AboutPage.jsx
│   │   ├── ServicesPage.jsx
│   │   ├── ServiceDetailPage.jsx
│   │   ├── NetworkPage.jsx
│   │   ├── NewsPage.jsx
│   │   ├── NewsDetailPage.jsx
│   │   ├── CredentialsPage.jsx   # route publik tetap /credential
│   │   ├── ContactPage.jsx
│   │   ├── CareersPage.jsx
│   │   └── NotFoundPage.jsx
│   │
│   ├── features/            # unit domain; masing-masing mandiri
│   │   ├── hero/            # hero Home + PageHeader untuk halaman lain
│   │   ├── about/
│   │   ├── services/        # contoh bentuk lengkap sebuah feature:
│   │   │   ├── components/          # hanya dipakai di dalam feature ini
│   │   │   ├── lib/                 # fungsi murni milik feature (getServices.js)
│   │   │   ├── ServicesOverview.jsx # komponen section tingkat atas
│   │   │   ├── ServiceShowcaseList.jsx   # kartu "layanan lainnya" di halaman detail
│   │   │   ├── ServiceDetailIntro.jsx
│   │   │   └── index.js             # PUBLIC API feature
│   │   ├── network/
│   │   ├── news/            # lib/getNews.js: sorting, cari by slug, ambil N terbaru
│   │   ├── credentials/
│   │   ├── contact/         # lib/sendInquiry.js: isi form → Web3Forms → admin@armada.co.id
│   │   └── careers/
│   │
│   ├── components/
│   │   ├── ui/              # primitive generik, tanpa logika bisnis
│   │   │   ├── Button.jsx, Container.jsx, Section.jsx, Heading.jsx
│   │   │   ├── Carousel.jsx, PhotoCollage.jsx, AddressLines.jsx
│   │   │   └── index.js
│   │   └── layout/          # kerangka halaman
│   │       ├── Navbar.jsx   (+ NavLinks, NavbarActions, MobileMenu, LanguageSwitcher)
│   │       ├── Footer.jsx   (+ FooterContact, FooterLinkList, FooterSocial, SocialIcon)
│   │       ├── PageLayout.jsx
│   │       ├── Seo.jsx
│   │       └── index.js     # hanya Navbar, Footer, PageLayout, Seo yang diekspor
│   │
│   ├── content/             # SEMUA teks & data, tanpa JSX
│   │   ├── index.js         # export { content } = { en, id } + data dari shared/
│   │   ├── shared/          # data yang sama di semua bahasa
│   │   │   ├── company.js   # nama, alamat, telp, WA, email
│   │   │   ├── media.js, serviceMedia.js   # import gambar + width/height
│   │   │   └── about.js, credentials.js, network.js
│   │   ├── en/              # teks bahasa Inggris (bentuk file identik dengan id/)
│   │   │   ├── index.js     # mengumpulkan file di folder ini
│   │   │   ├── meta.js      # nama bahasa (untuk language switcher)
│   │   │   ├── navigation.js, footer.js, pageHeaders.js
│   │   │   ├── seo.js       # title & description per halaman
│   │   │   └── home.js, about.js, services.js, network.js, credentials.js,
│   │   │       insightPage.js, contactCta.js, contactPage.js, careers.js
│   │   ├── id/              # teks Bahasa Indonesia, bentuk sama persis dengan en/
│   │   └── news/            # berita dikelola di CMS (lihat §9 News)
│   │       ├── index.js     # loadNews(): memuat berita (live: news-data.json)
│   │       └── articles.json  # diunduh dari CMS oleh `npm run news:pull` (di-.gitignore)
│   │
│   ├── hooks/               # hook global yang dipakai ≥ 2 feature
│   ├── lib/                 # fungsi murni: cn(), formatter, konstanta
│   ├── assets/
│   │   └── images/          # HANYA gambar siap-web yang di-import kode
│   │       ├── brand/           # logo Armada
│   │       ├── associations/    # logo asosiasi
│   │       └── home/ about/ services/ network/ credentials/ contact/
│   ├── styles/
│   │   └── index.css        # @import "tailwindcss"; @theme { token brand }
│   ├── main.jsx
│   └── entry-server.jsx     # entry build SSR untuk prerender
│
├── eslint.config.js
├── .prettierrc
├── jsconfig.json
├── vite.config.js
├── index.html
├── PROJECT_CONTEXT.md       # dokumen ini
├── docs/                    # dokumentasi per bagian (holding-structure.md)
└── README.md
```

### Aset gambar

- `src/assets/images/` hanya berisi file yang di-import kode. Nama file & folder **kebab-case**,
  tanpa spasi, dikelompokkan per halaman (`services/stevedoring-1.jpg`).
- File mentah dari desainer (PNG besar, PDF, video, logo asli) ada di `design-source/` di root.
  Folder ini **tidak ikut ke Git** (`.gitignore`), jadi wajib punya cadangan di luar laptop.
  Path seperti `3.SERVICES/…` atau `6.CREDENTIALS/…` di komentar kode merujuk ke folder ini.
- Menambah gambar: simpan file asli di `design-source/`, kompres/resize, taruh hasilnya di
  `src/assets/images/<halaman>/`, lalu import dari `content/shared/` (bukan dari komponen).
- Font berasal dari `@fontsource/montserrat` dan ikon dari `lucide-react`, jadi tidak ada folder
  `assets/fonts` atau `assets/icons`.

### Tanggung jawab tiap folder

| Folder | Boleh berisi | Tidak boleh berisi |
|---|---|---|
| `app/` | Router, provider, root component | Markup halaman, konten |
| `pages/` | Komposisi section + `<Seo>` | Logika, state, markup panjang, teks hardcode |
| `features/<x>/` | Section, sub-komponen, hook lokal milik domain itu | Import dari feature lain |
| `components/ui/` | Primitive visual yang dipakai ≥ 3 tempat | Pengetahuan tentang domain logistik |
| `components/layout/` | Navbar, Footer, wrapper halaman | Logika feature |
| `content/` | Object/array JS murni | JSX, import komponen |
| `lib/` | Fungsi murni tanpa React | Komponen, hook |
| `hooks/` | Hook generik lintas feature | Hook yang hanya dipakai 1 feature |

---

## 5. Aturan Dependensi (Boundaries)

Arah import yang diizinkan:

```
app → pages → features → components (ui, layout) → lib
                 ↓              ↓
              content         hooks
```

- `features/A` **tidak boleh** import dari `features/B`. Jika dua feature butuh hal yang sama, pindahkan ke `components/ui`, `hooks`, atau `lib`.
- Dari luar feature, import **hanya lewat `index.js`**: `import { ServicesSection } from '@/features/services'` ✅ — bukan `'@/features/services/components/ServiceCard'` ❌.
- `components/ui` tidak boleh import dari `features`, `pages`, atau `content`.
- `content/` tidak import apa pun selain aset gambar.
- Gunakan alias `@/` untuk import lintas folder; path relatif hanya di dalam folder yang sama.

**Enforcement:** aturan ini dijaga oleh ESLint (`eslint-plugin-boundaries` atau `import/no-restricted-paths`), bukan hanya disiplin manual. Lint error = tidak boleh di-merge.

---

## 6. Konvensi Komponen

- Function component, **named export** (bukan default export) agar rename & pencarian konsisten.
- Satu komponen per file. Nama file = nama komponen (`ServiceCard.jsx`).
- Props maksimal ±5–6. Lebih dari itu → pertimbangkan composition (`children`) atau pecah komponen.
- Data masuk lewat props dari `content/`; komponen tidak mengimpor `content/` secara langsung kecuali komponen section tingkat atas.
- Tidak ada prop drilling lebih dari 2 level. Jika terjadi, tinjau ulang struktur sebelum memakai Context.
- State lokal dulu. Context hanya untuk state yang benar-benar global (mis. menu mobile terbuka).
- Logika non-trivial (validasi form, kalkulasi) dipindah ke hook atau `lib/`, bukan di dalam JSX.
- Tidak ada komentar yang menjelaskan *apa* kode lakukan; komentar hanya untuk *mengapa*.

### Pola section

```jsx
// features/services/ServicesSection.jsx
import { Section, Container, Heading } from '@/components/ui'
import { services } from '@/content/services'
import { ServiceCard } from './components/ServiceCard'

export function ServicesSection() {
  return (
    <Section id="layanan">
      <Container>
        <Heading eyebrow={services.eyebrow} title={services.title} />
        {/* ... */}
      </Container>
    </Section>
  )
}
```

### Pola halaman

```jsx
// pages/HomePage.jsx — hanya komposisi
import { Seo } from '@/components/layout'
import { HeroSection } from '@/features/hero'
import { ServicesSection } from '@/features/services'
import { NetworkSection } from '@/features/network'
import { LatestNewsSection } from '@/features/news'
import { ContactCta } from '@/features/contact'
import { seo } from '@/content/seo'

export function HomePage() {
  return (
    <>
      <Seo {...seo.home} />
      <HeroSection />
      <ServicesSection />
      <NetworkSection variant="summary" />
      <LatestNewsSection limit={3} />
      <ContactCta />
    </>
  )
}
```

---

## 7. Konvensi Penamaan

| Jenis | Format | Contoh |
|---|---|---|
| Komponen | PascalCase | `ServiceCard.jsx` |
| Section utama feature | `<Nama>Section` | `NetworkSection.jsx` |
| Halaman | `<Nama>Page` | `CredentialsPage.jsx` |
| Hook | camelCase, awalan `use` | `useMobileMenu.js` |
| Utilitas / content | camelCase | `formatPhone.js`, `services.js` |
| Folder | kebab-case / lowercase | `features/network/` |
| Konstanta | UPPER_SNAKE_CASE | `WHATSAPP_NUMBER` |
| Route | lowercase, sama dengan nama menu | `/network`, `/contact` (pengecualian: `/credential` tetap tunggal karena URL-nya sudah dipakai; nama di kode `credentials`) |
| Slug detail | kebab-case | `/news/pembukaan-depo-baru` |

Bahasa: **kode dalam bahasa Inggris**. Bahasa konten/teks UI mengikuti keputusan di bagian 14.
Jika dua bahasa, seluruh teks UI wajib lewat content layer per bahasa sejak awal (jangan
ditambahkan belakangan).

---

## 8. Styling

- Semua warna, font, radius, dan shadow didefinisikan sebagai token di `@theme` (`src/styles/index.css`).
- **Dilarang** nilai arbitrer seperti `text-[#1a2b3c]`, `mt-[37px]`. Jika butuh nilai baru, tambahkan token.
- Gabungkan class kondisional dengan `cn()`; jangan template string manual.
- Variant komponen (mis. `Button` primary/secondary) didefinisikan sebagai object map di file komponen itu sendiri.
- Class Tailwind yang panjang dan berulang → jadikan komponen, **bukan** `@apply`.
- Mobile-first: style dasar untuk mobile, breakpoint (`md:`, `lg:`) untuk layar lebih besar.
- Satu skala spacing vertikal antar-section yang konsisten (didefinisikan di komponen `Section`).

### Token brand

Palet resmi terdiri dari 4 warna. **Tidak boleh menambah warna di luar palet ini** (termasuk
biru, hijau, abu-abu baru). Variasi dibuat dengan opacity token, bukan warna baru.

```css
@theme {
  --color-*: initial;            /* matikan palet bawaan Tailwind agar hanya token brand yang tersedia */

  --color-brand: #ed1c24;        /* merah utama */
  --color-brand-dark: #940417;   /* merah gelap — SEMENTARA, hex dari sampel gambar, tunggu konfirmasi */
  --color-ink: #1f2834;          /* navy gelap — SEMENTARA, hex dari sampel gambar, tunggu konfirmasi */
  --color-surface: #fefafe;      /* putih hangat, latar utama */

  --color-white: #ffffff;
  --color-transparent: transparent;
  --color-current: currentColor;

  --font-heading: 'Montserrat', …system font stack;
  --font-body: 'Montserrat', …system font stack;
}
```

Teks sekunder & garis tidak punya warna sendiri — pakai opacity dari `ink`:
`text-ink/70` (teks sekunder), `border-ink/10` (garis pemisah), `bg-ink/5` (latar section selang-seling).

### Peran warna & aturan kontras (WCAG AA)

| Token | Peran | Kontras vs `surface` | Aturan |
|---|---|---|---|
| `ink` | Teks utama, heading, navbar/footer gelap | 14.4 : 1 ✅ | Warna teks default |
| `brand-dark` | Link, teks merah ukuran kecil, hover tombol, tombol dengan teks kecil | 8.9 : 1 ✅ | Pakai ini bila butuh merah di teks < 24px |
| `brand` | Aksen: garis, ikon, label besar, tombol CTA utama, highlight | **4.2 : 1 ⚠️** | **Tidak lolos AA untuk teks ukuran normal.** Hanya untuk teks besar (≥ 24px, atau ≥ 19px bold), elemen grafis, dan latar tombol dengan teks bold ≥ 19px |
| `surface` | Latar halaman, teks di atas `ink` / `brand-dark` | — | |

- `brand` di atas `ink` hanya 3.4 : 1 → jangan untuk teks di atas footer/section gelap; cukup untuk garis/ikon.
- Merah adalah aksen, bukan latar dominan. Patokan proporsi: `surface` dan `ink` mendominasi, merah ±10%.
- Jangan menaruh `brand` dan `brand-dark` bersebelahan sebagai dua warna setara; `brand-dark` adalah
  turunan `brand` untuk keterbacaan & state (hover/active), bukan warna aksen kedua.

---

## 9. Content Layer

- Setiap file di `content/` mengekspor object/array dengan bentuk yang konsisten.
- Setiap item yang dirender dalam list punya `id` atau `slug` stabil (dipakai sebagai `key` dan route).
- Data yang belum tersedia ditulis sebagai placeholder eksplisit: `'[ISI: jumlah unit armada]'`. **Jangan pernah mengarang data.**

Contoh bentuk:

```js
// content/services.js
export const services = {
  eyebrow: 'Layanan',
  title: '[ISI]',
  items: [
    {
      slug: 'trucking-container',
      name: '[ISI]',
      summary: '[ISI]',
      process: ['[ISI]'],
      documents: ['[ISI]'],
    },
  ],
}
```

### News (dikelola lewat CMS sejak 2026-12-08)

Berita adalah satu-satunya konten yang sering bertambah, jadi **dikelola non-developer lewat CMS**
(repo terpisah `armada-cms`: API NestJS + PostgreSQL + halaman admin, di `cms.armada.co.id`).
Menambah, mengubah, atau menghapus artikel dilakukan di halaman admin, bukan di repo ini.

Alurnya:

1. Admin menyimpan artikel di CMS (status *Draft* atau *Published*).
2. Tombol **Publish to website** di CMS memicu GitHub Actions (`repository_dispatch` bertipe
   `cms-publish`, lihat `.github/workflows/deploy.yml`).
3. Sebelum build, `npm run news:pull` (`scripts/fetch-news.js`) mengunduh artikel
   *Published* dari `GET <CMS_API_URL>/api/articles` ke `src/content/news/articles.json`
   (di-.gitignore). Website tetap statis dan setiap artikel tetap di-prerender (SEO).
   Run dari CMS (dan run malam) memakai job cepat `publish`: satu job, tanpa lint & format:check
   (kode di `main` sudah lolos saat di-push), langsung build lalu upload.
   Data artikel ada di `news-data.json` (ditulis `scripts/prerender.js`), bukan di bundle JS, jadi
   perubahan artikel hanya mengubah file itu dan halaman yang menampilkan artikel. Upload FTP pun
   hanya beberapa file, bukan seluruh situs. Browser selalu mengecek versi terbarunya
   (`fetch` dengan `cache: 'no-cache'` di `content/news/index.js`), karena hosting tidak
   menjalankan aturan cache di `public/.htaccess`.
4. Jika CMS tidak bisa dihubungi, build berhenti dan situs live tidak berubah.
5. Artikel boleh punya **tanggal take-down** (opsional). Mulai 00:00 WIB tanggal itu CMS tidak lagi
   mengirimnya, dan workflow berjalan otomatis **setiap malam pukul 00:05 WIB** (`schedule` di
   deploy.yml), jadi artikel itu hilang dari situs live malam itu juga tanpa perlu Publish. Di CMS
   artikel tetap ada dengan status *Expired*. Run malam hanya jalan bila variable `CMS_API_URL`
   sudah diisi.

Untuk development lokal: jalankan CMS, lalu `CMS_API_URL=http://127.0.0.1:3000 npm run news:pull`
(atau tulis `CMS_API_URL=...` di `.env.local`) sebelum `npm run dev`.

Gambar cover di-upload lewat CMS dan disajikan dari domain CMS (`cover.src` berupa URL absolut),
bukan dari `src/assets/`. Bentuk satu artikel tetap sama seperti dulu, jadi komponen tidak
berubah. CMS memvalidasi bentuk ini (`armada-cms/src/articles/article.schema.ts`); menambah jenis
blok baru berarti mengubah `ArticleBody.jsx` di sini **dan** schema + editor blok di CMS.

```js
// Satu artikel di articles.json — kedua bahasa
{
  slug: 'judul-berita',            // unik, dipakai di URL /news/:slug dan /id/news/:slug
  date: '2026-11-23',              // ISO, dipakai untuk sorting; '' = belum ada tanggal (tidak ditampilkan)
  featured: false,                 // artikel unggulan terbaru jadi lead story di /news
  cover: { src: 'https://cms.armada.co.id/uploads/<file>.jpg', width: 1600, height: 900 },
  en: {
    title: '...',
    category: '...',               // mis. Industry Events, Operations
    excerpt: '...',                // 1–2 kalimat untuk kartu; juga paragraf pembuka di halaman artikel
    // Blok isi: string = paragraf (*teks* = miring); { heading }; { list: [{ lead, text }] } =
    // poin-poin dengan awalan tebal; { actions: [{ label, to }] } = tombol ke halaman situs
    // (features/news/components/ArticleBody.jsx). body kosong = artikel "sedang disiapkan".
    body: ['...', { heading: '...' }, { list: [{ lead: '...', text: '...' }] }],
  },
  id: { title: '...', category: '...', excerpt: '...', body: [] },
}
```

### Dua bahasa

- File di `content/en/` dan `content/id/` wajib punya bentuk (key) yang identik.
- Komponen mengambil teks lewat `content[locale]`, dengan `locale` dari `useLocale()`.
- Data yang tidak diterjemahkan (kontak, nomor izin) ada di `content/shared/`.
- Placeholder `[ISI: ...]` tetap ditulis dalam Bahasa Indonesia di kedua bahasa.

```js
// content/news/index.js — artikel dari CMS (diunduh oleh `npm run news:pull`)
export let news = [] // terisi setelah loadNews(), yang ditunggu main.jsx dan entry-server.jsx
export async function loadNews() { … }
```

- Baca `news` di dalam fungsi/komponen, jangan di level atas modul (saat itu masih kosong).

- Sorting, pencarian by slug, dan "ambil N terbaru" ada di `features/news/lib/getNews.js`, bukan di komponen.
- Slug tidak berubah setelah dipublikasikan (agar link lama tidak rusak). CMS menolak perubahan
  slug untuk artikel berstatus *Published*.

### Credentials

- Setiap item: `id`, `type` (legalitas / izin / sertifikasi / asosiasi), `name`, `issuer`, `number` (opsional), `validUntil` (opsional), `image` (opsional).
- Hanya tampilkan kredensial yang dokumennya benar-benar dimiliki dan masih berlaku.
- Pertimbangkan apakah nomor dokumen perlu ditampilkan penuh atau cukup nama & penerbitnya.

---

## 10. Kualitas Non-Fungsional

**Aksesibilitas**
- HTML semantik (`header`, `nav`, `main`, `section`, `footer`), satu `h1` per halaman, urutan heading tidak lompat.
- Semua gambar punya `alt` bermakna (atau `alt=""` jika dekoratif).
- Kontras minimal WCAG AA; focus state terlihat; seluruh navigasi bisa dengan keyboard.

**Performa**
- Gambar WebP/AVIF, `width`/`height` eksplisit, `loading="lazy"` untuk gambar di bawah fold.
  **Sementara:** foto dari folder aset asli (PNG besar) dikompres manual ke JPEG di
  `src/assets/images/` dan hanya versi itu yang di-import. File asli ada di `design-source/`. Konversi ke
  WebP/AVIF butuh tool build (dependency baru), jadi menunggu persetujuan.
- Semua halaman kecuali Home di-*lazy load* per route (`lazy` di `app/router.jsx`).
- Font di-host sendiri, `font-display: swap`, maksimal 2 keluarga font.

**SEO**
- Title & meta description unik per halaman (dari `content/seo.js`).
- Open Graph image, `robots.txt`, `sitemap.xml`.
- Catatan: SPA murni kurang ideal untuk SEO. Halaman **News** membuat ini lebih penting, karena
  berita biasanya ingin ditemukan lewat Google dan dibagikan dengan preview (judul + gambar) per artikel.
  **Diputuskan 2026-11-13: SPA + prerender saat build** (struktur folder tetap sama). Setiap
  route di kedua bahasa, termasuk `/news/:slug`, di-render menjadi HTML statis.
  **Sudah dibuat:** `npm run build` = build client → build `src/entry-server.jsx` (SSR) →
  `scripts/prerender.js` menulis `dist/<route>/index.html` + `dist/404.html`. Daftar route ada di
  `getPrerenderPaths()`; layanan & artikel baru otomatis ikut. Hosting harus menyajikan
  `/about` dari `/about/index.html` (default di Netlify/Vercel/Cloudflare Pages; nginx:
  `try_files $uri $uri/index.html /404.html`). `hreflang`, `canonical`, dan `sitemap.xml` masih
  menunggu domain produksi.
- Setiap halaman detail berita punya title, description, dan OG image sendiri.

---

## 11. Anti "AI Slop"

**Visual**
- Tidak ada gradient ungu-biru, glassmorphism, blob dekoratif, atau glow neon.
- Tidak ada emoji sebagai ikon. Ikon dari satu set yang konsisten.
- Tidak setiap section berupa grid 3 kartu berikon. Bentuk mengikuti isi: tabel rute, peta cakupan, timeline proses, galeri armada.
- Animasi minimal dan fungsional. Tidak ada efek fade-in di setiap elemen saat scroll.
- Maksimal 2 typeface; palet warna terbatas mengikuti brand.
- Foto armada/depo/operasional asli lebih diutamakan daripada foto stok.

**Copy**
- Dilarang frasa generik: "solusi terbaik", "terpercaya dan profesional", "berkomitmen memberikan pelayanan terbaik", "mitra terpercaya Anda".
- Tulis spesifik dan bisa diverifikasi: jenis kontainer (20ft/40ft), pelabuhan dan depo yang dilayani, dokumen yang diurus, jam operasional, cara pemesanan.
- Kalimat pendek, langsung, nada profesional tanpa berlebihan.

**Nama & istilah (ditetapkan 2026-11-17)**
- Nama badan hukum ditulis lengkap: **PT Armada Logistik Indonesia**. Nama merek/grup dalam
  kalimat: **Armada**. Bentuk "PT Armada" tidak dipakai karena bukan nama badan hukum mana pun.
- Bagian berita: **Insights** di kedua bahasa (diputuskan 2026-11-18), sama di menu, judul
  halaman, judul section Home, dan title SEO. Dalam kalimat biasa berbahasa Indonesia kata
  bendanya tetap "insight" (mis. "Insight lainnya"), tanpa akhiran -s.
- Nama layanan mengikuti `content/<locale>/services.js` (mis. "3PL" di kedua bahasa, diputuskan
  2026-11-18). Urutan layanan juga mengikuti file itu, dimulai dari Freight Forwarding.
- Teks ringkasan (pembuka About, intro Credentials, meta description) hanya boleh memuat hal yang
  tertulis di data: tonggak sejarah, daftar layanan, lokasi jaringan, dan isi dokumen kredensial.

**Kejujuran data**
- Dilarang mengarang angka statistik, testimoni, logo klien, sertifikasi, penghargaan, atau tahun berdiri.
- Data yang belum ada → placeholder `[ISI: ...]`, bukan angka karangan.

---

## 12. Cara Kerja (untuk AI & developer)

1. **Rencana dulu.** Sebelum menulis kode, sebutkan file yang akan dibuat/diubah/dihapus beserta alasannya. Tunggu konfirmasi untuk perubahan struktural.
2. **Perubahan kecil.** Kerjakan satu feature/section per langkah. Untuk revisi kecil, tampilkan bagian yang berubah saja, jangan regenerasi seluruh file.
3. **Jangan ubah struktur folder atau konvensi** tanpa diminta. Jika menurutmu struktur perlu berubah, usulkan dulu.
4. **Jangan tambah dependency** tanpa persetujuan.
5. **Tandai asumsi** secara eksplisit di akhir jawaban.
6. **Jangan mengarang konten** — gunakan placeholder.
7. Setiap kode yang diberikan harus lolos lint dan mengikuti aturan boundaries.

---

## 13. Definition of Done

Sebuah perubahan dianggap selesai jika:

- [ ] Lolos `npm run lint` tanpa warning boundaries
- [ ] Mengikuti struktur folder & arah dependensi
- [ ] Tidak ada teks hardcode di JSX (semua dari `content/`)
- [ ] Tidak ada nilai Tailwind arbitrer
- [ ] Responsif di mobile (≥ 360px), tablet, desktop
- [ ] Bisa dinavigasi dengan keyboard, kontras AA
- [ ] Gambar teroptimasi & punya `alt`
- [ ] Tidak ada komponen > ~150 baris
- [ ] Tidak ada data karangan

---

## 14. Data yang Perlu Dilengkapi

| Data | Status |
|---|---|
| Logo (SVG) | ⚠️ Sementara PNG (`src/assets/images/brand/logo-armada.png`, crop dari file asli). Versi SVG & versi terang untuk latar gelap masih dibutuhkan |
| URL halaman Login | [ISI] — tombol Login tersembunyi sampai diisi |
| Nomor WhatsApp | [ISI] — tombol WhatsApp tersembunyi sampai diisi |
| Sertifikat Halal, foto Leadership | [ISI] — logo APTRINDO bersih ✅ (`src/assets/images/associations/aptrindo.png`) |
| Tanggal terbit & isi lengkap artikel, isi halaman Careers | [ISI] |
| Perusahaan per layanan (Integrated Services) | ✅ dari desain revisi: Stevedoring = Gapura Segara Nusantara/Borneo/Nauli, Trucking = Armada Lintas Nusantara |
| Warna brand (hex) | ✅ #ed1c24, #fefafe — ⚠️ hex navy & merah gelap perlu konfirmasi |
| Font heading & body | ✅ Montserrat (2026-11-13), dari desain Home |
| **About:** profil singkat, sejarah, visi-misi | ✅ milestones, leadership, struktur holding (dari desain) — visi-misi [ISI] |
| **Services:** daftar layanan + alur proses + dokumen yang diurus | ✅ teks & galeri dari desain — alur proses & dokumen [ISI] |
| **Network:** pelabuhan, depo, kota/rute, kantor/cabang, mitra | ✅ 5 wilayah + Integrated Services (dari desain) |
| **News:** 2–3 berita awal (judul, tanggal, isi, foto) | ⚠️ 4 artikel (judul, ringkasan, foto) — tanggal & isi [ISI] |
| **Credentials:** legalitas, izin, sertifikasi, asosiasi yang boleh ditampilkan | ✅ IMSBC, keagenan kapal, APBMI/ISAA/APTRINDO, KTA (NPWP, SIUPBM & foto disamarkan) |
| Alamat kantor, telepon, WhatsApp, email, jam operasional | ✅ alamat, telepon, email — WhatsApp & jam operasional [ISI] |
| Foto armada & operasional asli | ✅ dari folder aset (sebagian resolusi rendah) |
| Bahasa website | ✅ Dua bahasa — Inggris (default, `/`) + Indonesia (`/id`) |
| Domain & hosting tujuan | [ISI] |
