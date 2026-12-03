// Teks untuk /services dan /services/:slug (berdasarkan desain). Foto digabung berdasarkan
// slug (dan foto galeri berdasarkan id) dari content/shared/serviceMedia.js.
// Aturan penulisan (PROJECT_CONTEXT §11): sebutkan apa yang dicakup layanan; tanpa superlatif
// atau janji yang tidak bisa diperiksa.
export const services = {
  overview: {
    eyebrow: 'Apa yang kami kerjakan',
    title: 'Layanan Kami',
    intro: 'Layanan logistik dan maritim terintegrasi, di darat dan di pelabuhan.',
  },
  labels: {
    detailEyebrow: 'Layanan Kami',
    talkToTeam: 'Bicara dengan Tim Kami',
    learnMore: 'Selengkapnya',
    otherServices: 'Jelajahi layanan kami lainnya',
    // {name} diganti dengan nama layanan.
    galleryLabel: 'Foto: {name}',
    goTo: 'Ke slide',
  },
  items: [
    {
      slug: 'freight-forwarding',
      name: 'Freight Forwarding',
      summary: 'Freight forwarding angkutan laut dan udara global untuk kargo Anda.',
      intro:
        'Kami mengelola rute pengiriman, ruang kapal, dan dokumen logistik dari asal hingga tujuan.',
      coverAlt: 'Truk kontainer Armada di samping kapal kargo di bawah gantry crane pelabuhan.',
      gallery: {
        'container-shipping': {
          alt: 'Terminal peti kemas dengan gantry crane, dilihat dari seberang dermaga.',
          caption: 'Pengiriman kontainer internasional melalui rute pelabuhan global.',
        },
        'container-fleet': {
          alt: 'Deretan truk kontainer hijau Armada terparkir di depo.',
          caption: 'Truk kontainer siap untuk pengambilan dan pengiriman kargo yang terkoordinasi.',
        },
        'container-haulage': {
          alt: 'Truk kontainer hijau Armada di pelabuhan, di bawah gantry crane.',
          caption: 'Pengangkutan kontainer dari pelabuhan ke tujuan darat.',
        },
      },
    },
    {
      slug: '3pl-logistics',
      name: '3PL',
      summary:
        'Layanan rantai pasok terintegrasi, dari manajemen inventaris hingga pemenuhan pesanan.',
      intro:
        'Layanan 3PL kami mencakup rantai pasok dari manajemen inventaris hingga pemenuhan pesanan, dan dapat disesuaikan dengan volume Anda.',
      coverAlt: 'Lorong gudang dengan rak palet tinggi dan reach truck.',
      gallery: {
        storage: {
          alt: 'Lorong gudang dengan rak palet tinggi dan reach truck.',
          caption:
            'Rak penyimpanan gudang berkapasitas besar yang tertata untuk manajemen inventaris.',
        },
        'order-handling': {
          alt: 'Dua staf gudang berompi keselamatan memeriksa barang di atas palet.',
          caption: 'Penanganan dan pemenuhan pesanan oleh tim khusus.',
        },
        'stock-control': {
          alt: 'Staf gudang memeriksa stok dengan tablet di antara rak.',
          caption: 'Kontrol stok dan jaminan kualitas di setiap tahap proses.',
        },
      },
    },
    {
      slug: 'land-transportation',
      name: 'Transportasi Darat',
      summary: 'Layanan trucking dan transportasi darat untuk pengiriman door-to-door.',
      intro:
        'Armada truk kami mengangkut kargo antara pelabuhan dan tujuan di daratan. Kendaraan dilengkapi pelacakan real-time.',
      coverAlt: 'Truk Armada mengangkut kontainer di area gudang.',
      gallery: {
        'port-haulage': {
          alt: 'Truk Armada membawa kontainer di bawah gantry crane pelabuhan.',
          caption:
            'Angkutan dari pelabuhan ke darat yang menghubungkan transportasi laut dan jalan raya.',
        },
        fleet: {
          alt: 'Deretan truk kontainer Armada di lapangan pelabuhan.',
          caption: 'Armada truk yang siap menangani beragam jenis dan volume kargo.',
        },
        'door-to-door': {
          alt: 'Tiga truk kontainer Armada di depan dok muat gudang.',
          caption: 'Distribusi darat door-to-door dengan pelacakan real-time.',
        },
      },
    },
    {
      slug: 'warehousing',
      name: 'Pergudangan',
      summary: 'Fasilitas penyimpanan yang aman, terintegrasi dengan manajemen inventaris.',
      intro:
        'Fasilitas pergudangan kami menyediakan pilihan ruang yang fleksibel, pelacakan inventaris real-time, dan penanganan yang disesuaikan.',
      coverAlt: 'Wheel loader di samping material curah dalam hanggar penyimpanan.',
      gallery: {
        'indoor-storage': {
          alt: 'Lorong gudang panjang dengan rak berisi barang dalam kardus.',
          caption:
            'Penyimpanan dalam ruangan yang aman dan bersih, dengan ruang yang fleksibel untuk kargo Anda.',
        },
        'port-access': {
          alt: 'Pekerja gudang memindahkan barang dalam kardus di antara tumpukan palet.',
          caption: 'Gudang dengan akses langsung ke pelabuhan utama.',
        },
        dispatch: {
          alt: 'Reach truck bekerja di antara rak palet biru.',
          caption: 'Gudang dan armada yang terhubung untuk pengiriman yang cepat.',
        },
      },
    },
    {
      slug: 'customs-clearance',
      name: 'Customs Clearance',
      summary: 'Kepatuhan kepabeanan dan pengurusan dokumen untuk kiriman impor dan ekspor.',
      intro:
        'Tim customs broker kami menangani regulasi impor dan ekspor, kepatuhan regulasi, perhitungan pajak, dan proses clearance untuk kiriman Anda.',
      coverAlt:
        'Dua staf Armada berhelm dan berompi keselamatan memegang sampel produk di samping kontainer terbuka.',
      gallery: {
        inspection: {
          alt: 'Dua staf Armada berhelm dan berompi keselamatan memegang sampel produk di samping kontainer terbuka.',
          caption:
            'Pemeriksaan sampel produk di area kontainer sebagai bagian dari proses kepabeanan.',
        },
        supervision: {
          alt: 'Dua staf Armada memeriksa dokumen di pintu kontainer yang terbuka.',
          caption: 'Pengawasan di lapangan dan komunikasi untuk mempercepat pengeluaran kargo.',
        },
        documentation: {
          alt: 'Staf menandatangani dokumen kapal di meja, dengan stempel dan map dokumen kapal.',
          caption: 'Dokumen impor dan ekspor disiapkan dan diurus sesuai regulasi.',
        },
      },
    },
    {
      slug: 'shipping-agency',
      name: 'Keagenan Kapal',
      summary:
        'Layanan keagenan pelabuhan dan dukungan kapal untuk turnaround dan operasional pelabuhan yang efisien.',
      intro:
        'Kami menyediakan layanan keagenan pelabuhan sepanjang waktu bagi pemilik dan operator kapal, dari port clearance dan bunkering hingga pergantian kru dan perbekalan.',
      coverAlt: 'Kapal kargo bersandar di pelabuhan.',
      gallery: {
        'vessel-at-berth': {
          alt: 'Kapal kargo berada di sisi dermaga pelabuhan.',
          caption: 'Kapal bersandar saat singgah di pelabuhan.',
        },
        coordination: {
          alt: 'Staf keagenan dan petugas berdiskusi di atas kapal.',
          caption: 'Koordinasi dan dukungan operasional 24/7 bagi pemilik kapal dan nakhoda.',
        },
        'vessel-at-sea': {
          alt: 'Kapal kargo di laut berdampingan dengan tugboat.',
          caption: 'Kapal kargo dan tugboat saat operasi maritim.',
        },
      },
    },
    {
      slug: 'stevedoring',
      name: 'Stevedoring',
      summary:
        'Layanan bongkar muat kargo untuk pemuatan dan pembongkaran yang aman dan cepat di pelabuhan.',
      intro:
        'Operasi stevedoring kami menggunakan alat berat dan tenaga terlatih untuk menangani kargo breakbulk, kontainer, dan heavy-lift dengan aman dan cepat.',
      coverAlt: 'Grab bucket membongkar muatan curah dari palka kapal.',
      gallery: {
        'bulk-handling': {
          alt: 'Konveyor memuat batu bara ke tongkang saat senja.',
          caption: 'Bongkar muat kargo curah dengan alat berat.',
        },
        'barge-transfer': {
          alt: 'Crane memuat kargo curah ke tongkang di laut.',
          caption:
            'Penanganan tongkang dan transfer kargo ship-to-ship di laut maupun terminal sungai.',
        },
        'round-the-clock': {
          alt: 'Peralatan muat pelabuhan beroperasi pada malam hari.',
          caption: 'Operasi stevedoring 24/7 sesuai protokol keselamatan pelabuhan.',
        },
      },
    },
  ],
}
