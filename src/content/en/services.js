// Copy for /services and /services/:slug, based on the design. Photos are joined by slug
// (and gallery photos by id) from content/shared/serviceMedia.js.
// Wording rule (PROJECT_CONTEXT §11): say what the service covers; no superlatives or promises
// that cannot be checked.
export const services = {
  overview: {
    eyebrow: 'What we do',
    title: 'Our Services',
    intro: 'Integrated logistics and maritime services, on land and at the port.',
  },
  labels: {
    detailEyebrow: 'Our Service',
    talkToTeam: 'Talk to Our Team',
    learnMore: 'Learn More',
    otherServices: 'Explore our other services',
    // {name} is replaced with the service name.
    galleryLabel: 'Photos: {name}',
    goTo: 'Go to slide',
  },
  items: [
    {
      slug: 'freight-forwarding',
      name: 'Freight Forwarding',
      summary: 'Global ocean and air freight forwarding for your cargo.',
      intro:
        'We manage shipping routes, vessel space, and logistics documentation from origin to destination.',
      coverAlt: 'Armada container truck beside a cargo ship under port gantry cranes.',
      gallery: {
        'container-shipping': {
          alt: 'Container terminal with gantry cranes seen across the harbor.',
          caption: 'International container shipping across global port routes.',
        },
        'container-fleet': {
          alt: 'A line of green Armada container trucks parked at a depot.',
          caption: 'Container trucks ready for coordinated freight pickup and delivery.',
        },
        'container-haulage': {
          alt: 'Green Armada container truck at a port beneath a gantry crane.',
          caption: 'Container haulage between the port and inland destinations.',
        },
      },
    },
    {
      slug: '3pl-logistics',
      name: '3PL',
      summary: 'Integrated supply chain services, from inventory management to order fulfillment.',
      intro:
        'Our 3PL services cover the supply chain from inventory management to order fulfillment, and scale with your volume.',
      coverAlt: 'Warehouse aisle with tall pallet racking and a reach truck.',
      gallery: {
        storage: {
          alt: 'Warehouse aisle with tall pallet racking and a reach truck.',
          caption: 'High-capacity warehouse racking, organized for inventory management.',
        },
        'order-handling': {
          alt: 'Two warehouse staff in safety vests reviewing palletized goods.',
          caption: 'Order handling and fulfillment by a dedicated team.',
        },
        'stock-control': {
          alt: 'Warehouse staff member checking stock on a tablet between racks.',
          caption: 'Stock control and quality assurance at every stage of the process.',
        },
      },
    },
    {
      slug: 'land-transportation',
      name: 'Inland Transportation',
      summary: 'Trucking and inland transport for door-to-door delivery.',
      intro:
        'Our fleet moves cargo between ports and inland destinations. Vehicles are equipped with real-time tracking.',
      coverAlt: 'Armada truck hauling a container at a warehouse.',
      gallery: {
        'port-haulage': {
          alt: 'Armada truck carrying a container under a port gantry crane.',
          caption: 'Port-to-land haulage that connects sea and road transport.',
        },
        fleet: {
          alt: 'Row of Armada container trucks at a port yard.',
          caption: 'A trucking fleet equipped for diverse cargo types and volumes.',
        },
        'door-to-door': {
          alt: 'Three Armada container trucks at a warehouse loading dock.',
          caption: 'Door-to-door land distribution with real-time tracking.',
        },
      },
    },
    {
      slug: 'warehousing',
      name: 'Warehousing',
      summary: 'Secure storage facilities integrated with inventory management.',
      intro:
        'Our warehousing facilities offer flexible space options, real-time inventory tracking, and customized handling.',
      coverAlt: 'Wheel loader beside stored bulk material inside a large warehouse.',
      gallery: {
        'indoor-storage': {
          alt: 'Long warehouse aisle with racks of boxed goods.',
          caption: 'Secure, clean indoor storage with flexible space for your cargo.',
        },
        'port-access': {
          alt: 'Warehouse workers moving boxed goods between stacked pallets.',
          caption: 'Warehouses with direct access to major ports.',
        },
        dispatch: {
          alt: 'Reach truck working between blue pallet racks.',
          caption: 'Warehouse and fleet working together for fast dispatch.',
        },
      },
    },
    {
      slug: 'customs-clearance',
      name: 'Customs Clearance',
      summary: 'Customs compliance and document clearance for import and export shipments.',
      intro:
        'Our customs brokers handle import and export regulations, regulatory compliance, tax assessment, and clearance for your shipments.',
      coverAlt:
        'Two Armada staff in hard hats and safety vests holding product samples beside an open container.',
      gallery: {
        inspection: {
          alt: 'Two Armada staff in hard hats and safety vests holding product samples beside an open container.',
          caption:
            'On-site product sample checks beside an open container during customs clearance.',
        },
        supervision: {
          alt: 'Two Armada staff checking documents at the doors of an open container.',
          caption: 'On-site supervision and communication to speed up cargo release.',
        },
        documentation: {
          alt: 'Staff member signing vessel documents at a desk, with a rubber stamp and ship files.',
          caption:
            'Import and export documentation prepared and cleared in compliance with regulations.',
        },
      },
    },
    {
      slug: 'shipping-agency',
      name: 'Shipping Agency',
      summary:
        'Port agency and vessel support services for efficient turnarounds and port operations.',
      intro:
        'We provide round-the-clock port agency services for vessel owners and operators, from port clearance and bunkering to crew change and supplies.',
      coverAlt: 'Cargo vessel berthed at a port.',
      gallery: {
        'vessel-at-berth': {
          alt: 'Cargo vessel alongside a port quay.',
          caption: 'Vessel at berth during a port call.',
        },
        coordination: {
          alt: 'Agency staff and officials meeting on board a vessel.',
          caption: '24/7 operational coordination and support for vessel owners and shipmasters.',
        },
        'vessel-at-sea': {
          alt: 'Cargo vessel at sea alongside a tugboat.',
          caption: 'Cargo vessel and tugboat during maritime operations.',
        },
      },
    },
    {
      slug: 'stevedoring',
      name: 'Stevedoring',
      summary: 'Cargo handling and stevedoring for safe, fast loading and unloading at ports.',
      intro:
        'Our stevedoring operations use heavy machinery and trained personnel to handle breakbulk, containerized, and heavy-lift cargo safely and quickly.',
      coverAlt: "Grab bucket unloading bulk cargo from a ship's hold.",
      gallery: {
        'bulk-handling': {
          alt: 'Conveyor loading coal onto a barge at dusk.',
          caption: 'Bulk cargo loading and unloading with heavy machinery.',
        },
        'barge-transfer': {
          alt: 'Crane loading bulk cargo onto a barge at sea.',
          caption: 'Barge handling and ship-to-ship cargo transfer at sea or river terminals.',
        },
        'round-the-clock': {
          alt: 'Port loading equipment working at night.',
          caption: '24/7 stevedoring operations following port safety protocols.',
        },
      },
    },
  ],
}
