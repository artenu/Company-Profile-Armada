import cover from '@/assets/images/services/land-transportation-2.jpg'

export default {
  slug: 'paket-belanja-online-tepat-waktu',
  date: '[ISI: tanggal terbit, format YYYY-MM-DD]',
  cover: { src: cover, width: 1920, height: 1440 },
  en: {
    title: 'Online Orders Delivered on Time, Even When Demand Peaks',
    category: 'Transport & Warehousing',
    excerpt:
      'With online shopping now a habit, parcel volumes spike almost every month—especially during twin-date promotions and ahead of long holidays.',
    // Full text: a string per paragraph, or { list: [{ lead, text }] } for bullet points.
    // Translated from the Indonesian text supplied on 2026-11-18.
    body: [
      'Twin-date promotions and year-end discounts often multiply online shopping transactions within a short time. Behind the scenes, this surge in orders requires goods to move very quickly, from the seller’s warehouse and the sorting centre all the way to the buyer.',
      'Late deliveries in peak season are usually caused by parcels piling up at transit warehouses or by a shortage of intercity trucks. When a line-haul departure slips by even one day, parcels immediately back up at the final distribution points.',
      'On-time delivery can still be maintained through solid land transport coordination:',
      {
        list: [
          {
            lead: 'Scheduling truck departures at regular intervals',
            text: 'without waiting too long for a full load, so that parcels keep flowing through the sorting warehouses.',
          },
          {
            lead: 'Optimising inter-island and intercity routes',
            text: 'to cut waiting time at transit points.',
          },
          {
            lead: 'Keeping standby trucks ready',
            text: 'to absorb sudden surges in parcel volume on peak promotion days.',
          },
        ],
      },
      'The speed and consistency of the logistics fleet decide whether customers are satisfied when they shop online at times of high demand.',
    ],
  },
  id: {
    title: 'Paket Belanja Online Tepat Waktu Meski Permintaan Sedang Tinggi',
    category: 'Transportasi & Gudang',
    excerpt:
      'Kebiasaan masyarakat berbelanja secara daring (online) membuat lonjakan pengiriman paket terjadi hampir setiap bulan, terutama saat promo tanggal kembar atau menjelang hari libur panjang.',
    // Isi lengkap: string per paragraf, atau { list: [{ lead, text }] } untuk poin-poin.
    // Naskah dari klien, 2026-11-18.
    body: [
      'Promo tanggal kembar dan diskon akhir tahun sering kali membuat volume transaksi belanja daring melonjak berkali-kali lipat dalam waktu singkat. Di balik layar, lonjakan pesanan ini menuntut pergerakan barang yang sangat cepat mulai dari gudang penjual, pusat sortir, hingga ke tangan pembeli.',
      'Keterlambatan pengiriman saat musim puncak umumnya terjadi akibat penumpukan paket di gudang transit atau kurangnya armada pengangkut antarkota. Ketika jadwal pengiriman *line-haul* meleset satu hari saja, antrean paket di titik distribusi akhir akan langsung menumpuk.',
      'Ketepatan waktu pengiriman tetap dapat dijaga melalui koordinasi transportasi darat yang solid:',
      {
        list: [
          {
            lead: 'Penjadwalan keberangkatan truk secara berkala',
            text: 'tanpa harus menunggu muatan penuh secara berlebihan agar arus paket di gudang sortir terus mengalir.',
          },
          {
            lead: 'Optimalisasi rute antarpulau dan antarkota',
            text: 'untuk memangkas waktu tunggu di titik transit.',
          },
          {
            lead: 'Kesiapan armada cadangan',
            text: 'guna menyerap lonjakan volume paket secara mendadak pada hari-hari puncak promo.',
          },
        ],
      },
      'Kecepatan dan konsistensi armada logistik menjadi faktor penentu kepuasan pelanggan saat berbelanja daring di tengah tingginya permintaan.',
    ],
  },
}
