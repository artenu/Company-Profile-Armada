// Copy for /careers. A general page: HR has not published any openings yet, so it describes the
// kinds of work at Armada and says plainly that no positions are open, without inventing roles,
// benefits or an application process. Every claim here repeats something the site already says
// (services, network, milestones, credentials). When openings exist, list them in `openings`.
export const careers = {
  header: {
    eyebrow: 'Careers',
    title: 'Grow with Armada',
    intro:
      'From the port to the warehouse to the road, our people keep cargo moving across Indonesia. We are always glad to meet people who want to build a career in logistics.',
    imageAlt: 'Armada port team on site',
  },
  areas: {
    eyebrow: 'Where you could work',
    title: 'Work across the whole supply chain',
    intro:
      'Armada companies cover freight, land transport, warehousing, agency and port operations, so careers here reach every part of logistics.',
    // `id` picks the icon in features/careers/CareerAreas.jsx.
    items: [
      {
        id: 'port',
        title: 'Port & stevedoring',
        body: 'Loading and unloading operations at ports and anchorages, from Jakarta to Kalimantan and Sumatera.',
      },
      {
        id: 'transport',
        title: 'Trucking & distribution',
        body: 'Planning and running inland transport, so cargo reaches its destination on time.',
      },
      {
        id: 'warehouse',
        title: 'Warehousing & 3PL',
        body: 'Storing, handling and managing goods for customers in our warehouses.',
      },
      {
        id: 'agency',
        title: 'Shipping agency & customs',
        body: 'Coordinating vessel calls, port clearance and customs documents.',
      },
      {
        id: 'forwarding',
        title: 'Freight forwarding',
        body: 'Arranging ocean and air freight for our customers, from origin to destination.',
      },
      {
        id: 'office',
        title: 'Office & support',
        body: 'Sales, finance, administration and other teams that keep operations running.',
      },
    ],
  },
  why: {
    eyebrow: 'Why Armada',
    title: 'A growing group, on land and at sea',
    items: [
      {
        id: 'growth',
        title: 'Growing since 2013',
        body: 'Armada began with freight forwarding and has since added trucking, shipping agency and stevedoring companies.',
        link: { label: 'Our milestones', to: '/about#milestones' },
      },
      {
        id: 'network',
        title: 'Operations across Indonesia',
        body: 'We work in Jakarta, Kalimantan Timur, Kalimantan Selatan, Sumatera Utara and Sumatera Selatan.',
        link: { label: 'See our network', to: '/network' },
      },
      {
        id: 'skills',
        title: 'Skills that are recognised',
        body: 'Our staff hold training certificates in IMSBC Code cargo handling, shipping agency, and loading and unloading foreman competence.',
        link: { label: 'View credentials', to: '/credential' },
      },
    ],
  },
  openings: {
    eyebrow: 'Open positions',
    title: 'No open positions at the moment',
    body: 'New openings will be announced on this page. In the meantime, follow our social media for news from Armada.',
    contactPrompt: 'Interested in working with us, or have a question?',
    contactCta: 'Contact us',
    // Used when ASS has published openings.
    list: {
      title: 'Current openings',
      viewDetails: 'View details',
      hideDetails: 'Hide details',
      about: 'About the role',
      requirements: 'Requirements',
      closesOn: 'Applications close',
      sendTo: 'Send your CV to',
      applyGmail: 'Apply with Gmail',
      apply: 'Other email app',
      applySubject: 'Application',
      types: { permanent: 'Permanent', contract: 'Contract' },
    },
  },
}
