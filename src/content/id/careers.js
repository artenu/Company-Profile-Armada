// Teks untuk /careers. Halaman umum: HR belum membuka lowongan, jadi halaman ini menggambarkan
// bidang kerja di Armada dan menyatakan apa adanya bahwa belum ada lowongan, tanpa mengarang
// posisi, tunjangan, atau cara melamar. Setiap klaim mengulang hal yang sudah ada di situs
// (layanan, jaringan, tonggak sejarah, kredensial). Jika lowongan sudah ada, isi di `openings`.
export const careers = {
  header: {
    eyebrow: 'Karier',
    title: 'Tumbuh bersama Armada',
    intro:
      'Dari pelabuhan, gudang, hingga jalan raya, tim kami menjaga muatan terus bergerak di seluruh Indonesia. Kami selalu senang bertemu orang yang ingin membangun karier di bidang logistik.',
    imageAlt: 'Tim pelabuhan Armada di lapangan',
  },
  areas: {
    eyebrow: 'Bidang kerja',
    title: 'Berkarya di seluruh rantai pasok',
    intro:
      'Perusahaan Armada mencakup freight, transportasi darat, pergudangan, keagenan kapal, dan operasi pelabuhan, sehingga karier di sini menjangkau semua sisi logistik.',
    // `id` menentukan ikon di features/careers/CareerAreas.jsx.
    items: [
      {
        id: 'port',
        title: 'Pelabuhan & stevedoring',
        body: 'Operasi bongkar muat di pelabuhan dan area labuh, dari Jakarta hingga Kalimantan dan Sumatera.',
      },
      {
        id: 'transport',
        title: 'Trucking & distribusi',
        body: 'Merencanakan dan menjalankan transportasi darat agar muatan tiba tepat waktu.',
      },
      {
        id: 'warehouse',
        title: 'Pergudangan & 3PL',
        body: 'Menyimpan, menangani, dan mengelola barang pelanggan di gudang kami.',
      },
      {
        id: 'agency',
        title: 'Keagenan kapal & kepabeanan',
        body: 'Mengoordinasikan kedatangan kapal, clearance pelabuhan, dan dokumen kepabeanan.',
      },
      {
        id: 'forwarding',
        title: 'Freight forwarding',
        body: 'Mengatur pengiriman kargo pelanggan lewat laut dan udara, dari asal hingga tujuan.',
      },
      {
        id: 'office',
        title: 'Kantor & pendukung',
        body: 'Sales, keuangan, administrasi, dan tim lain yang menjaga operasi tetap berjalan.',
      },
    ],
  },
  why: {
    eyebrow: 'Mengapa Armada',
    title: 'Grup yang terus tumbuh, di darat dan di laut',
    items: [
      {
        id: 'growth',
        title: 'Tumbuh sejak 2013',
        body: 'Armada dimulai dari freight forwarding, lalu berkembang dengan perusahaan trucking, keagenan kapal, dan stevedoring.',
        link: { label: 'Tonggak sejarah kami', to: '/about#milestones' },
      },
      {
        id: 'network',
        title: 'Beroperasi di berbagai wilayah Indonesia',
        body: 'Kami bekerja di Jakarta, Kalimantan Timur, Kalimantan Selatan, Sumatera Utara, dan Sumatera Selatan.',
        link: { label: 'Lihat jaringan kami', to: '/network' },
      },
      {
        id: 'skills',
        title: 'Keahlian yang diakui',
        body: 'Staf kami memegang sertifikat pelatihan penanganan muatan IMSBC Code, keagenan kapal, dan kompetensi mandor bongkar muat.',
        link: { label: 'Lihat kredensial', to: '/credential' },
      },
    ],
  },
  openings: {
    eyebrow: 'Lowongan',
    title: 'Belum ada lowongan saat ini',
    body: 'Lowongan baru akan diumumkan di halaman ini. Sementara itu, ikuti media sosial kami untuk kabar terbaru dari Armada.',
    contactPrompt: 'Tertarik bekerja bersama kami, atau punya pertanyaan?',
    contactCta: 'Hubungi kami',
    // Dipakai saat ada lowongan yang tayang dari ASS.
    list: {
      title: 'Lowongan yang sedang dibuka',
      viewDetails: 'Lihat detail',
      hideDetails: 'Tutup detail',
      about: 'Tentang posisi ini',
      requirements: 'Persyaratan',
      closesOn: 'Lamaran ditutup',
      sendTo: 'Kirim CV ke',
      applyGmail: 'Lamar lewat Gmail',
      apply: 'Aplikasi email lain',
      applySubject: 'Lamaran',
      types: { permanent: 'Karyawan tetap', contract: 'Kontrak' },
    },
  },
}
