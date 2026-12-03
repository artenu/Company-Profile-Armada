// Teks untuk /about. Foto, orang, dan struktur holding ada di content/shared/about.js.
export const about = {
  story: {
    eyebrow: 'Tentang Armada',
    title: 'Kisah Kami',
    // Merangkum tonggak sejarah di bawah; isinya tidak boleh melebihi yang tertulis di sana.
    body: 'Armada berawal pada 2013 dengan freight forwarding sebagai layanan pertamanya. Sejak itu grup ini berkembang dengan perusahaan trucking, keagenan kapal, dan stevedoring, dengan operasi stevedoring di Jakarta, Kalimantan Timur, Kalimantan Selatan, dan Sumatera Utara.',
  },
  milestones: {
    eyebrow: 'Tonggak Sejarah',
    title: 'Perjalanan kami',
    // Urut tanggal; id menjadi kunci foto di content/shared/about.js.
    items: [
      {
        id: 'founding-2013',
        year: '2013',
        title: 'Awal Perjalanan',
        body: 'Mendirikan perusahaan logistik pertama, dimulai dengan layanan freight forwarding sebagai fondasi layanan logistik terintegrasi.',
        alt: 'Kapal kontainer dan truk Armada di pelabuhan, dengan tulisan tahun 2013.',
      },
      {
        id: 'fleet-2019',
        year: '2019',
        title: 'Memperbesar Armada',
        body: 'Mendirikan entitas trucking kedua untuk menambah kapasitas armada serta mempercepat operasional dan pengiriman.',
        alt: 'Deretan truk kontainer Armada di depo, dengan tulisan tahun 2019.',
      },
      {
        id: 'stevedoring-2020',
        year: '2020',
        title: 'Merambah Stevedoring',
        body: 'Memperluas operasi stevedoring di Jakarta sebagai langkah strategis memasuki layanan penanganan kargo pelabuhan.',
        alt: 'Grab bucket membongkar muatan dari palka kapal, dengan tulisan tahun 2020.',
      },
      {
        id: 'shipping-agency-2021',
        year: '2021',
        title: 'Dukungan Maritim Terintegrasi',
        body: 'Mendirikan perusahaan keagenan kapal di Jakarta untuk koordinasi maritim dan port clearance yang lancar.',
        alt: 'Staf keagenan dan petugas berdiskusi di atas kapal, dengan tulisan tahun 2021.',
      },
      {
        id: 'kalimantan-2023',
        year: '2023',
        title: 'Ekspansi ke Kalimantan',
        body: 'Memperluas jangkauan ke Kalimantan Timur dengan mendirikan perusahaan stevedoring baru untuk melayani pusat-pusat industri utama.',
        alt: 'Grab crane memuat batu bara ke tongkang di laut, dengan tulisan tahun 2023.',
      },
      {
        id: 'north-sumatra-2024',
        year: '2024',
        title: 'Menjangkau Sumatera Utara',
        body: 'Memperkuat kehadiran di koridor barat dengan mendirikan entitas stevedoring baru di Sumatera Utara.',
        alt: 'Truk memuat kargo karungan di samping crane pelabuhan, dengan tulisan tahun 2024.',
      },
    ],
  },
  leadership: {
    title: 'Kepemimpinan',
    intro: 'Orang-orang yang menjaga operasional tetap berjalan.',
    roles: {
      director: 'Direktur',
      commissioner: 'Komisaris',
    },
  },
  holding: {
    title: 'Struktur Holding',
    intro: 'PT Armada Logistik Indonesia dan anak perusahaannya, beserta persentase kepemilikan.',
    ownershipLabel: 'Kepemilikan',
    regionPreposition: 'di',
    roles: {
      '3pl': '3PL',
      stevedoring: 'Stevedoring',
      trucking: 'Transportasi Darat',
      'shipping-agency': 'Keagenan Kapal',
    },
  },
}
