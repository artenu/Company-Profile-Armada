// Copy for /network, plus the location sites and map alt text that the Home network section
// also uses. Regions and companies come from content/shared/network.js.
export const network = {
  page: {
    eyebrow: 'Network',
    title: 'Our Network',
    intro:
      'Key ports and logistics hubs across Sumatera, Jawa, and Kalimantan, coordinated as one network.',
  },
  locationsHeading: 'Operating locations',
  mapAlt:
    'Map of Indonesia showing Armada locations: Belawan Port (Sumatera Utara); Samarinda Port, Muara Berau Anchorage, and Muara Jawa Anchorage (Kalimantan Timur); Tanjung Priok Port and Marunda Port (Jakarta); Banjarmasin Port and Taboneo Anchorage (Kalimantan Selatan); and Boom Baru Port in Palembang (Sumatera Selatan).',
  // Keyed by location id, from the /network design.
  sites: {
    'north-sumatra': ['Belawan Port'],
    'east-kalimantan': ['Muara Berau Anchorage', 'Muara Jawa Anchorage', 'Samarinda Port'],
    jakarta: ['Tanjung Priok Port', 'Marunda Port'],
    'south-kalimantan': ['Banjarmasin Port', 'Taboneo Anchorage'],
    'south-sumatra': ['Palembang Boom Baru Port'],
  },
  integrated: {
    title: 'Integrated Services',
    intro:
      'Armada companies work together across logistics, vessel services, port operations, and cargo handling.',
    // Keyed by group id (content/shared/network.js → integratedServiceGroups).
    groups: {
      '3pl': {
        category: '3PL',
        services: [
          'Freight Forwarding',
          'Inland Transportation',
          'Warehousing',
          'Customs Clearance',
        ],
      },
      'shipping-agency': {
        category: 'Shipping Agency',
        services: [
          'Owner protective agent (OPA)',
          'Shipping consultancy / advisory service',
          'Cargo handling supervision',
          'Auditor / technician on board arrangement',
          'On board representative assistance',
          'Fumigation application and removal',
          'Cash to master services',
          'Crew repatriation',
          'Ship provision supply',
          'Bunkering supply',
          'Underwater inspection and cleaning',
          'Other services',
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
