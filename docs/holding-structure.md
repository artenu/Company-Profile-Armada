# Holding Structure (halaman About)

Dokumentasi section **Holding Structure** di `/about#holding-structure` (ID:
`/id/about#holding-structure`): data yang dipakai, cara bagan digambar, dan cara mengubahnya.

---

## 1. Yang ditampilkan

Bagan kepemilikan PT Armada Logistik Indonesia dan anak perusahaannya. Setiap kartu memuat nama
PT, kode singkat, peran (dan wilayah, jika ada), serta persentase saham yang dimiliki induknya.

```
PT Armada Logistik Indonesia (ALI) · 3PL
├── PT Armada Lintas Nusantara (ALN) · Transportasi Darat ·········· 96,67%
├── PT Armada Segara Nusantara (ASN) · Keagenan Kapal ·············· 99,00%
├── PT Gapura Segara Nusantara (GSN) · Stevedoring di Jakarta ······ 99,00%
│   ├── PT Gapura Segara Nauli (GSNauli) · Stevedoring di Sumatera Utara ···· 99,90%
│   └── PT Gapura Segara Banjar (GSBanjar) · Stevedoring di Kalimantan Selatan · 99,00%
└── PT Gapura Segara Borneo (GSB) · Stevedoring di Kalimantan Timur · 99,60%
```

Persentase pada GSNauli dan GSBanjar adalah saham yang dimiliki **GSN**, bukan ALI.

---

## 2. Alur data

```
content/shared/about.js   → holdingStructure (pohon perusahaan, sama di semua bahasa)
content/<locale>/about.js → holding (judul, intro, label peran, kata "di"/"in")
          │
          ▼
features/about/HoldingStructureSection.jsx   section + heading
          │
          ▼
features/about/components/HoldingTree.jsx    memilih tata letak sesuai lebar layar
          ├── < 1280px → holding-tree/VerticalBranch.jsx  (daftar menurun, rekursif)
          └── ≥ 1280px → holding-tree/HorizontalTree.jsx  (bagan mendatar)
                              │
                              ├── holding-tree/SubsidiaryList.jsx  (pasangan anak GSN)
                              └── holding-tree/OrgNode.jsx         (satu kartu perusahaan)
```

| File | Isi |
|---|---|
| `src/content/shared/about.js` | `holdingStructure`: data pohon (nama, kode, peran, kepemilikan, wilayah) |
| `src/content/en/about.js`, `src/content/id/about.js` | `holding`: `title`, `intro`, `ownershipLabel`, `regionPreposition`, `roles` |
| `src/features/about/HoldingStructureSection.jsx` | Section dengan `id="holding-structure"` (target submenu About Us) |
| `src/features/about/sectionIds.js` | Daftar id section About, termasuk `holding: 'holding-structure'` |
| `src/features/about/components/HoldingTree.jsx` | Merender dua tata letak; hanya satu yang tampil |
| `.../holding-tree/HorizontalTree.jsx` | Bagan desktop: induk di atas, empat anak berjajar |
| `.../holding-tree/VerticalBranch.jsx` | Bagan mobile/tablet: daftar menjorok dengan garis di kiri |
| `.../holding-tree/SubsidiaryList.jsx` | Dua kartu berdampingan untuk anak perusahaan GSN |
| `.../holding-tree/OrgNode.jsx` | Kartu perusahaan |
| `src/lib/format.js` | `formatPercent()`: 99.6 → "99.60%" (EN) / "99,60%" (ID) |
| `src/styles/index.css` | Utility `w-tree-column`, `w-tree-column-pair`, `inset-x-pair-centers` |

---

## 3. Bentuk data

Setiap node di `holdingStructure`:

| Field | Wajib | Keterangan |
|---|---|---|
| `id` | ya | Unik, dipakai sebagai `key` React |
| `name` | ya | Nama resmi PT |
| `code` | tidak | Singkatan, tampil dalam kurung di bawah nama |
| `role` | ya | Kunci peran: `3pl`, `trucking`, `shipping-agency`, `stevedoring`. Teksnya ada di `holding.roles` tiap bahasa |
| `ownership` | tidak | Persen saham yang dimiliki **induk langsung**, sebagai angka (`99.6`, bukan `'99,6%'`). Root tidak punya |
| `region` | tidak | Nama provinsi/kota, **tetap Bahasa Indonesia** di semua bahasa |
| `children` | tidak | Array node anak |

Teks peran dirakit di `OrgNode`: `roles[role]` + `regionPreposition` + `region`, misalnya
"Stevedoring di Jakarta" / "Stevedoring in Jakarta".

---

## 4. Dua tata letak

`HoldingTree` merender keduanya, lalu menyembunyikan salah satunya dengan `hidden` (CSS
`display: none`). Karena elemen yang disembunyikan tidak dibaca pembaca layar, bagan hanya
dibacakan sekali.

### Desktop (≥ 1280px, `xl`) — `HorizontalTree`

```
                  ┌──────────────┐
                  │     ALI      │   ← lebar satu kolom (w-tree-column)
                  └──────┬───────┘
     ┌───────────┬───────┴───┬───────────┐
 ┌───┴───┐   ┌───┴───┐   ┌───┴───┐   ┌───┴───┐
 │  ALN  │   │  ASN  │   │  GSN  │   │  GSB  │   ← 4 kolom flex-1, tinggi kartu h-40
 └───────┘   └───────┘   └───┬───┘   └───────┘
                       ┌─────┴─────┐
                   ┌───┴───┐   ┌───┴───┐
                   │GSNauli│   │GSBanjr│   ← SubsidiaryList "wide": selebar 2 kolom,
                   └───────┘   └───────┘     dipusatkan di bawah GSN
```

- Garis penghubung **bukan gambar**, melainkan `border` pada pseudo-element `before:`/`after:`
  di `<ul>` dan `<li>`. Garis horizontal tiap kolom dibagi dua (kiri dari `before`, kanan dari
  `after`); kolom pertama dan terakhir menghapus setengah bagian luarnya
  (`first:before:border-t-0`, `last:after:border-t-0`).
- Semua kartu setingkat diberi tinggi tetap `h-40` agar sejajar; persentase didorong ke bawah
  kartu dengan `mt-auto`.

### Mobile & tablet (< 1280px) — `VerticalBranch`

```
ALI
┃
┣━ ALN
┣━ ASN
┣━ GSN
┃   GSNauli | GSBanjar      ← ≥ 640px (sm): berdampingan (SubsidiaryList)
┃   ┣━ GSNauli              ← < 640px: daftar menjorok biasa
┃   ┗━ GSBanjar
┗━ GSB
```

- Rekursif: setiap node merender kartunya, lalu `<ul>` berisi anak-anaknya dengan garis kiri
  (`border-l-2`) dan tangkai kecil ke setiap kartu (`before:` pada `<li>`).
- Node yang punya **tepat dua** anak (saat ini hanya GSN) menampilkan anaknya berdampingan mulai
  lebar 640px; di bawah itu kembali ke daftar menjorok.

### Utility CSS khusus (`src/styles/index.css`)

Proyek melarang nilai arbitrer Tailwind (`w-[...]`), jadi ukuran yang bergantung pada geometri
bagan dibuat sebagai utility bernama:

| Utility | Nilai | Alasan |
|---|---|---|
| `w-tree-column` | `calc(25% - 1rem)` | Lebar isi satu dari empat kolom (`px-2` kiri-kanan = 1rem). Dipakai kartu ALI agar selebar kartu anak |
| `w-tree-column-pair` | `calc(200% + 1rem)` | Pasangan anak GSN selebar dua kolom termasuk celah di antaranya |
| `inset-x-pair-centers` | `left/right: calc(25% - 0.25rem)` | Garis horizontal yang menghubungkan titik tengah dua kartu berdampingan (`gap-4`) |

Ketiganya **mengasumsikan empat anak langsung di bawah ALI** dan **dua anak di bawah GSN**.

---

## 5. Aksesibilitas

- Hierarki disampaikan lewat `<ul>`/`<li>` bersarang, sehingga pembaca layar mengumumkan level
  dan jumlah item.
- Persentase didahului label tersembunyi `ownershipLabel` ("Kepemilikan: 99,00%").
- Format persen mengikuti bahasa halaman (`content/<locale>/meta.js → intlLocale`).
- Section memakai `aria-labelledby` ke judulnya dan `scroll-mt-20` agar judul tidak tertutup
  navbar saat dibuka dari submenu About Us.

---

## 6. Cara mengubah

**Mengubah persentase, nama, kode, atau wilayah.** Edit node di
`src/content/shared/about.js → holdingStructure`. Tidak perlu mengubah komponen.

**Menambah anak perusahaan di bawah GSN/GSB/dll.**
- Tambahkan node ke `children` induknya.
- Perhatikan: tampilan berdampingan (`SubsidiaryList`) hanya dipakai untuk **tepat dua** anak.
  Untuk tiga anak atau lebih di bawah node selain root, bagan desktop perlu disesuaikan
  (`SubsidiaryList` saat ini `grid-cols-2` dan hanya dirender untuk anak root di
  `HorizontalTree`).

**Menambah anak langsung ke-5 di bawah ALI.** Kolom tetap memakai `flex-1`, tetapi
`w-tree-column` (25%) dan `w-tree-column-pair` (200%) dihitung untuk empat kolom. Ubah nilai
kedua utility itu (misalnya 20% untuk lima kolom) dan periksa ulang garis penghubung.

**Menambah peran baru** (misalnya `warehousing`). Tambahkan kuncinya di `holding.roles` pada
**kedua** file `content/en/about.js` dan `content/id/about.js`, lalu pakai kunci itu di `role`.
Kunci yang tidak ada di `roles` akan tampil kosong.

**Mengubah judul atau intro section.** `content/<locale>/about.js → holding.title` / `intro`.

### Checklist setelah mengubah

1. `npm run lint` dan `npm run build` lolos.
2. Cek `/about#holding-structure` dan `/id/about#holding-structure` di lebar **1280px ke atas**
   (bagan mendatar: garis tersambung, kartu sejajar, tidak ada scroll horizontal).
3. Cek di lebar **< 640px** dan **640–1279px** (daftar menurun; pasangan anak GSN berdampingan
   mulai 640px).
4. Persentase tampil dengan format yang benar di kedua bahasa (titik vs koma).

---

## 7. Catatan data

- Sumber struktur dan persentase: desain About. Jangan mengubah tanpa konfirmasi perusahaan
  (PROJECT_CONTEXT: "jangan mengarang informasi perusahaan").
- Nama perusahaan yang sama juga muncul di `src/content/shared/network.js →
  integratedServiceGroups` (halaman `/network`, Integrated Services). Jika ada perusahaan
  baru atau nama berubah, perbarui keduanya. Saat ini daftar stevedoring di sana memuat GSN,
  GSB, dan GSNauli, tetapi **tidak memuat PT Gapura Segara Banjar**.
