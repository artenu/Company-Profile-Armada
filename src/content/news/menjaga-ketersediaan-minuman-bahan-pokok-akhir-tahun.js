import cover from '@/assets/images/services/3pl-logistics-1.jpg'

// Featured on /news (the design's lead story). Text from the design; EN is a translation.
export default {
  slug: 'menjaga-ketersediaan-minuman-bahan-pokok-akhir-tahun',
  date: '[ISI: tanggal terbit, format YYYY-MM-DD]',
  featured: true,
  cover: { src: cover, width: 1920, height: 1080 },
  en: {
    title: 'Keeping Beverages and Staples in Stock During the Year-End Surge',
    category: 'Year-End & Essentials',
    excerpt:
      'As the year ends, demand for packaged beverages and staple foods rises sharply. At the same time, holiday traffic and limits on truck operating hours make deliveries harder. Learn how planning shipments early and keeping a dedicated fleet ready keep minimarkets and neighborhood shops stocked without shortages.',
    // Full text: a string per paragraph, or { list: [{ lead, text }] } for bullet points.
    // Translated from the Indonesian text supplied on 2026-11-18.
    body: [
      'In the run-up to the year end, household consumption of packaged beverages and staple foods rises sharply. The long holiday period means retailers and distributors have to secure stock well before demand peaks. Without careful distribution planning, store shelves risk running empty just when shoppers are busiest.',
      'The biggest challenge in this period is heavy traffic and queues at distribution centres and ports. Large volumes of heavy goods need carefully sized transport capacity so that deliveries from factories to regional warehouses run without delays.',
      'To keep the supply chain stable, distribution companies usually take a few key steps:',
      {
        list: [
          {
            lead: 'Shipping more often, and earlier,',
            text: 'to avoid a pile-up of orders in the last week before the new year.',
          },
          {
            lead: 'Mapping alternative routes',
            text: 'to allow for congestion on the main intercity roads and for restrictions on freight vehicle operations.',
          },
          {
            lead: 'Making sure large-capacity trucks are ready',
            text: 'and checking shipment positions regularly, so that unloading schedules at retail warehouses stay precise.',
          },
        ],
      },
      'With disciplined fleet management and distribution schedules, beverages and staples stay available to consumers throughout the holiday season.',
    ],
  },
  id: {
    title: 'Menjaga Ketersediaan Minuman & Bahan Pokok saat Lonjakan Akhir Tahun',
    category: 'Akhir Tahun & Kebutuhan Pokok',
    excerpt:
      'Menjelang akhir tahun, kebutuhan minuman kemasan dan bahan pokok di masyarakat meningkat tajam. Di saat bersamaan, kemacetan arus mudik dan pembatasan jam operasional truk menjadi tantangan besar. Pelajari bagaimana perencanaan pengiriman lebih awal dan kesiapan armada khusus menjaga stok di minimarket maupun warung tetap aman tanpa kelangkaan.',
    // Isi lengkap: string per paragraf, atau { list: [{ lead, text }] } untuk poin-poin.
    // Naskah dari klien, 2026-11-18.
    body: [
      'Menjelang akhir tahun, konsumsi rumah tangga untuk minuman kemasan dan bahan pokok melonjak tajam. Periode libur panjang membuat ritel dan distributor harus mengamankan stok jauh sebelum puncak permintaan tiba. Tanpa perencanaan distribusi yang matang, rak toko berisiko kosong di saat pembeli justru sedang ramai.',
      'Tantangan terbesar pada fase ini adalah kepadatan arus lalu lintas dan antrean di pusat distribusi maupun pelabuhan. Volume barang yang berat dan berjumlah besar membutuhkan kapasitas angkut yang terukur agar pengiriman dari pabrik ke gudang regional berjalan tanpa hambatan.',
      'Untuk menjaga rantai pasok tetap stabil, perusahaan distribusi biasanya menerapkan beberapa langkah utama:',
      {
        list: [
          {
            lead: 'Menambah frekuensi pengiriman lebih awal',
            text: 'guna menghindari penumpukan order pada minggu terakhir menjelang pergantian tahun.',
          },
          {
            lead: 'Memetakan rute alternatif',
            text: 'untuk mengantisipasi kemacetan di jalur utama antarkota maupun pembatasan operasional kendaraan angkutan barang.',
          },
          {
            lead: 'Memastikan kesiapan armada berkapasitas besar',
            text: 'serta pemantauan posisi pengiriman secara berkala agar jadwal bongkar di gudang ritel tetap presisi.',
          },
        ],
      },
      'Dengan manajemen armada dan jadwal distribusi yang disiplin, ketersediaan minuman dan bahan pokok di tingkat konsumen tetap terjaga sepanjang musim liburan.',
    ],
  },
}
