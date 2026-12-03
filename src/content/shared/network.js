// Operating locations, in the order of the numbered pins on 4.NETWORK/MAP HD.jpg (the position
// is the pin number). Province names stay in Indonesian in every language, as on the map.
// Site names are per language: content/<locale>/network.js → sites, keyed by `id`.
export const networkLocations = [
  { id: 'north-sumatra', region: 'Sumatera Utara' },
  { id: 'east-kalimantan', region: 'Kalimantan Timur' },
  { id: 'jakarta', region: 'Jakarta' },
  { id: 'south-kalimantan', region: 'Kalimantan Selatan' },
  { id: 'south-sumatra', region: 'Sumatera Selatan' },
]

// "Integrated Services" on /network: the companies that run each service group (revised design,
// 2026-11-13). Category names and service lists are per language:
// content/<locale>/network.js → integrated. Array order = display order.
export const integratedServiceGroups = [
  { id: '3pl', companies: ['PT Armada Logistik Indonesia'] },
  { id: 'trucking', companies: ['PT Armada Lintas Nusantara'] },
  {
    id: 'stevedoring',
    companies: ['PT Gapura Segara Nusantara', 'PT Gapura Segara Borneo', 'PT Gapura Segara Nauli'],
  },
  { id: 'shipping-agency', companies: ['PT Armada Segara Nusantara'] },
]
