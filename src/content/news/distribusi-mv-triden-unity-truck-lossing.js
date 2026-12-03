import cover from '@/assets/images/services/stevedoring-3.jpg'

// Text supplied on 2026-11-18 (Indonesian); EN is a translation. The excerpts summarise the
// first paragraph. The cover is a stevedoring photo, not a photo of this vessel.
export default {
  slug: 'distribusi-mv-triden-unity-truck-lossing',
  date: '[ISI: tanggal terbit, format YYYY-MM-DD]',
  cover: { src: cover, width: 1920, height: 1058 },
  en: {
    title: 'Faster Cargo Distribution from MV TRIDEN UNITY with Truck Lossing',
    category: 'Stevedoring',
    excerpt:
      'MV TRIDEN UNITY was handled with a truck lossing scheme: cargo moved straight from the ship onto trucks, without waiting in the port’s storage areas before delivery.',
    // Full text: a string per paragraph, or { list: [{ lead, text }] } for bullet points.
    // *Asterisks* mark italics.
    body: [
      'Stevedoring for the vessel MV TRIDEN UNITY relied on a *truck lossing* scheme to move cargo straight from the ship onto land transport. The method keeps the supply chain moving, because the cargo does not have to wait in the port’s storage areas before it is delivered to the consignee.',
      'In practice, truck lossing needs enough trucks on hand and disciplined traffic management in the port. Every gap between trucks arriving alongside the ship lowers the hourly *discharging rate*.',
      'Several key points were closely monitored while MV TRIDEN UNITY was being handled:',
      {
        list: [
          {
            lead: 'Trucks ready in line with the ship’s cargo capacity,',
            text: 'so that discharging from the holds continues without long waits.',
          },
          {
            lead: 'Close communication between crane operators, signalmen and truck drivers',
            text: 'to keep loading positions accurate and work on the quay safe.',
          },
          {
            lead: 'Smooth paperwork and delivery notes',
            text: 'at the port exit gate, so that loaded trucks can leave straight away without causing congestion on the quay.',
          },
        ],
      },
      'Truck lossing on MV TRIDEN UNITY made loading and unloading shorter, safer and on target.',
    ],
  },
  id: {
    title: 'Percepatan Arus Distribusi Kapal MV TRIDEN UNITY Melalui Sistem Truck Lossing',
    category: 'Stevedoring',
    excerpt:
      'Bongkar muat MV TRIDEN UNITY mengandalkan skema truck lossing: kargo bergerak langsung dari kapal ke armada angkut darat tanpa tertahan di area penyimpanan pelabuhan.',
    // Isi lengkap: string per paragraf, atau { list: [{ lead, text }] } untuk poin-poin.
    // *Bintang* menandai huruf miring.
    body: [
      'Aktivitas *stevedoring* pada kapal MV TRIDEN UNITY mengandalkan skema *truck lossing* guna mempercepat pergerakan kargo langsung dari kapal menuju armada angkut darat. Metode ini efektif untuk menjaga kelancaran rantai pasok karena muatan tidak perlu tertahan di area penyimpanan pelabuhan sebelum didistribusikan ke lokasi penerima.',
      'Dalam pelaksanaannya, sistem *truck lossing* menuntut kesiapan armada truk dalam jumlah yang memadai serta manajemen lalu lintas pelabuhan yang disiplin. Setiap jeda kedatangan truk di lambung kapal dapat menurunkan produktivitas bongkar muat per jam (*discharging rate*).',
      'Sejumlah aspek utama menjadi fokus pengawasan selama penanganan MV TRIDEN UNITY berlangsung:',
      {
        list: [
          {
            lead: 'Kesiapan armada truk sesuai kapasitas muatan kapal',
            text: 'sehingga ritme pembongkaran dari palka berlangsung tanpa jeda tunggu yang lama.',
          },
          {
            lead: 'Sinergi komunikasi antara operator *crane*, petugas *signalman*, dan pengemudi truk',
            text: 'demi menjaga ketepatan posisi pemuatan serta keselamatan kerja di sisi dermaga.',
          },
          {
            lead: 'Kelancaran proses administrasi dan surat jalan',
            text: 'di pintu keluar pelabuhan agar truk yang telah terisi muatan dapat segera melaju tanpa menimbulkan penumpukan di area dermaga.',
          },
        ],
      },
      'Penerapan metode *truck lossing* pada MV TRIDEN UNITY memastikan proses bongkar muat berlangsung lebih ringkas, aman, dan tepat sasaran.',
    ],
  },
}
