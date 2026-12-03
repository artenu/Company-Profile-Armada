import cover from '@/assets/images/services/stevedoring-4.jpg'

// Text supplied on 2026-11-18 (Indonesian); EN is a translation. The excerpts summarise the
// first paragraph. The cover is a stevedoring photo, not a photo of this vessel.
export default {
  slug: 'bongkar-muat-mv-red-diamond-truck-lossing',
  date: '[ISI: tanggal terbit, format YYYY-MM-DD]',
  cover: { src: cover, width: 1536, height: 1024 },
  en: {
    title: 'Efficient Unloading of MV RED DIAMOND with the Truck Lossing Method',
    category: 'Stevedoring',
    excerpt:
      'MV RED DIAMOND was unloaded by truck lossing: cargo went straight from the ship’s hold onto trucks, without being stored in a warehouse or stacking yard, so it reached its destination faster.',
    // Full text: a string per paragraph, or { list: [{ lead, text }] } for bullet points.
    // *Asterisks* mark italics.
    body: [
      'Stevedoring for the vessel MV RED DIAMOND was carried out using the *truck lossing* method: cargo is moved directly from the ship’s hold onto trucks, without first being stored in a warehouse or a *stacking yard*. This way of working was chosen to cut out *double handling*, so goods move from the port to their final destination much faster.',
      'The success of truck lossing on MV RED DIAMOND depends heavily on matching the lifting speed of the ship’s cranes with the number of trucks available on the quay. If truck movements stall, discharging on board stops as well, and the ship risks staying longer at berth.',
      'To keep operations at a steady pace, the field team takes carefully measured coordination steps:',
      {
        list: [
          {
            lead: 'Strict control of the truck queue',
            text: 'on the first line of the quay, so that a replacement truck is always ready right under the crane as soon as the previous one has been loaded.',
          },
          {
            lead: 'Tally clerks and quay supervisors on site',
            text: 'to record the tonnage and quantity of cargo as it moves from the hold to the trucks.',
          },
          {
            lead: 'Coordinated truck departure schedules',
            text: 'so that loaded trucks leaving for the receiving warehouse and empty trucks returning to the port stay in balance.',
          },
        ],
      },
      'With well-coordinated truck lossing, the loading and unloading of MV RED DIAMOND kept storage costs down and shortened the ship’s time in port.',
    ],
  },
  id: {
    title: 'Efisiensi Bongkar Muat Kapal MV RED DIAMOND dengan Metode Truck Lossing',
    category: 'Stevedoring',
    excerpt:
      'Bongkar muat MV RED DIAMOND dilaksanakan dengan metode truck lossing: muatan dipindahkan langsung dari palka kapal ke bak truk tanpa penumpukan di gudang maupun lapangan penumpukan, sehingga lebih cepat sampai ke tujuan.',
    // Isi lengkap: string per paragraf, atau { list: [{ lead, text }] } untuk poin-poin.
    // *Bintang* menandai huruf miring.
    body: [
      'Penanganan aktivitas *stevedoring* pada kapal MV RED DIAMOND dilaksanakan menggunakan metode *truck lossing*, yaitu proses pemindahan muatan secara langsung dari palka kapal ke atas bak truk tanpa melalui penumpukan di gudang maupun lapangan penumpukan (*stacking yard*). Pola kerja ini dipilih untuk memangkas rantai penanganan barang (*double handling*) sehingga arus distribusi dari pelabuhan menuju tujuan akhir berjalan jauh lebih cepat.',
      'Keberhasilan metode *truck lossing* pada MV RED DIAMOND sangat bergantung pada sinkronisasi antara kecepatan angkat *crane* kapal dengan ketersediaan armada truk di sisi dermaga. Apabila pergerakan truk tersendat, proses pembongkaran di atas kapal otomatis tertahan dan berisiko menambah waktu sandar.',
      'Untuk menjaga ritme operasional tetap stabil, tim lapangan menerapkan langkah koordinasi yang terukur:',
      {
        list: [
          {
            lead: 'Pengaturan arus antrean truk secara ketat',
            text: 'di area lini satu dermaga agar truk pengganti selalu siap tepat di bawah jangkauan *crane* begitu truk sebelumnya selesai dimuat.',
          },
          {
            lead: 'Penempatan petugas *tally* dan pengawas dermaga',
            text: 'untuk mencatat tonase maupun jumlah muatan secara langsung saat perpindahan dari palka ke truk.',
          },
          {
            lead: 'Koordinasi jadwal keberangkatan armada',
            text: 'guna memastikan sirkulasi truk yang keluar menuju gudang penerima dan truk kosong yang kembali ke pelabuhan berjalan seimbang.',
          },
        ],
      },
      'Melalui penerapan *truck lossing* yang terkoordinasi, aktivitas bongkar muat MV RED DIAMOND mampu menekan biaya penumpukan sekaligus mempercepat waktu penyelesaian kapal di pelabuhan.',
    ],
  },
}
