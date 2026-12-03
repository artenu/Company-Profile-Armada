// Teks untuk /network, plus nama lokasi dan alt text peta yang juga dipakai section jaringan
// di Beranda. Nama provinsi dan perusahaan ada di content/shared/network.js.
export const network = {
  page: {
    eyebrow: 'Jaringan',
    title: 'Jaringan Kami',
    intro:
      'Pelabuhan dan simpul logistik utama di Sumatera, Jawa, dan Kalimantan, dikoordinasikan sebagai satu jaringan.',
  },
  locationsHeading: 'Lokasi operasional',
  mapAlt:
    'Peta Indonesia dengan lokasi Armada: Belawan Port (Sumatera Utara); Samarinda Port, Muara Berau Anchorage, dan Muara Jawa Anchorage (Kalimantan Timur); Tanjung Priok Port dan Marunda Port (Jakarta); Banjarmasin Port dan Taboneo Anchorage (Kalimantan Selatan); serta Boom Baru Port di Palembang (Sumatera Selatan).',
  // Berdasarkan id lokasi, dari desain /network.
  sites: {
    'north-sumatra': ['Pelabuhan Belawan'],
    'east-kalimantan': ['Area labuh Muara Berau', 'Area labuh Muara Jawa', 'Pelabuhan Samarinda'],
    jakarta: ['Pelabuhan Tanjung Priok', 'Pelabuhan Marunda'],
    'south-kalimantan': ['Banjarmasin Port', 'Taboneo Anchorage'],
    'south-sumatra': ['Palembang Boom Baru Port'],
  },
  integrated: {
    title: 'Layanan Terintegrasi',
    intro:
      'Perusahaan-perusahaan Armada bekerja sama di bidang logistik, layanan kapal, operasional pelabuhan, dan penanganan kargo.',
    // Berdasarkan id grup (content/shared/network.js → integratedServiceGroups).
    groups: {
      '3pl': {
        category: '3PL',
        services: [
          'Freight Forwarding',
          'Inland Transportation',
          'Pergudangan',
          'Customs Clearance',
        ],
      },
      'shipping-agency': {
        category: 'Keagenan Kapal',
        services: [
          'Owner protective agent (OPA)',
          'Konsultasi / layanan advisory pelayaran',
          'Pengawasan penanganan kargo',
          'Pengaturan auditor / teknisi di atas kapal',
          'Pendampingan perwakilan di atas kapal',
          'Aplikasi dan pelepasan fumigasi',
          'Layanan cash to master',
          'Repatriasi kru',
          'Pasokan perbekalan kapal',
          'Pasokan bunker',
          'Inspeksi dan pembersihan bawah air',
          'Layanan lainnya',
        ],
      },
      stevedoring: {
        category: 'Stevedoring and Port Services',
        services: [
          'Cargo Stevedoring',
          'Cargodoring',
          'Cargo Receiving & Delivery',
          'Project Cargo',
        ],
      },
      trucking: {
        category: 'Inland Transportation',
        services: [
          'Container Trailer',
          'Colt Diesel Double(CDD)',
          'Grandmax',
          'Pick up',
          'Wing Box',
        ],
      },
    },
  },
}
