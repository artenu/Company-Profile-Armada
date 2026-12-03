// Copy for /about. Photos, people and the holding tree come from content/shared/about.js.
export const about = {
  story: {
    eyebrow: 'About Armada',
    title: 'Our Story',
    // Summarises the milestones below; it must not say more than they do.
    body: 'Armada began in 2013 with freight forwarding as its first service. Since then the group has grown to include trucking, shipping agency, and stevedoring companies, with stevedoring operations in Jakarta, Kalimantan Timur, Kalimantan Selatan, and Sumatera Utara.',
  },
  milestones: {
    eyebrow: 'Milestones',
    title: 'How we grew',
    // In date order; ids key the photos in content/shared/about.js.
    items: [
      {
        id: 'founding-2013',
        year: '2013',
        title: 'The Beginning',
        body: 'Established our first logistics company, beginning with freight forwarding and laying the groundwork for integrated logistics services.',
        alt: 'Container ship and Armada truck at a port, with the year 2013.',
      },
      {
        id: 'fleet-2019',
        year: '2019',
        title: 'Growing Our Fleet',
        body: 'Founded a second trucking entity to expand fleet capacity, boosting operational speed and delivery.',
        alt: 'A row of Armada container trucks at a depot, with the year 2019.',
      },
      {
        id: 'stevedoring-2020',
        year: '2020',
        title: 'Expanding into Stevedoring',
        body: 'Expanded our stevedoring operations in Jakarta, marking a strategic entry into port cargo handling services.',
        alt: "Grab bucket unloading cargo from a ship's hold, with the year 2020.",
      },
      {
        id: 'shipping-agency-2021',
        year: '2021',
        title: 'Integrated Maritime Support',
        body: 'Founded a dedicated shipping agency in Jakarta to provide seamless maritime coordination and port clearance.',
        alt: 'Agency staff and officials meeting on board a vessel, with the year 2021.',
      },
      {
        id: 'kalimantan-2023',
        year: '2023',
        title: 'Kalimantan Expansion',
        body: 'Expanded our footprint to Kalimantan Timur by establishing a new stevedoring company to serve key industrial hubs.',
        alt: 'Grab crane loading coal onto a barge at sea, with the year 2023.',
      },
      {
        id: 'north-sumatra-2024',
        year: '2024',
        title: 'Reaching Sumatera Utara',
        body: 'Strengthened our western corridor presence with the establishment of a new stevedoring entity in Sumatera Utara.',
        alt: 'Trucks loading bagged cargo beside port cranes, with the year 2024.',
      },
    ],
  },
  leadership: {
    title: 'Leadership',
    intro: 'The people who keep operations moving.',
    roles: {
      director: 'Director',
      commissioner: 'Commissioner',
    },
  },
  holding: {
    title: 'Holding Structure',
    intro: 'PT Armada Logistik Indonesia and its subsidiaries, with the share held in each.',
    ownershipLabel: 'Ownership',
    regionPreposition: 'in',
    roles: {
      '3pl': '3PL',
      stevedoring: 'Stevedoring',
      trucking: 'Inland Transportation',
      'shipping-agency': 'Shipping Agency',
    },
  },
}
