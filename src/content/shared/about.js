import milestone2013 from '@/assets/images/about/milestone-2013-updated.jpg'
import milestone2019 from '@/assets/images/about/milestone-2019.jpg'
import milestone2020Stevedoring from '@/assets/images/about/milestone-2020-stevedoring.jpg'
import milestone2021ShippingAgency from '@/assets/images/about/milestone-2021-shipping-agency.jpg'
import milestone2023 from '@/assets/images/about/milestone-2023.jpg'
import milestone2024NorthSumatra from '@/assets/images/about/milestone-2024-north-sumatra.jpg'

// Keyed by milestone id (content/<locale>/about.js → milestones.items). The year is part of
// each photo, as in the design. assets/images/about/*.jpg are 2.ABOUT/MILESTONES/*.png re-encoded for the web;
// the 2013 photo comes from the supplied "2013 (3).png" with transparent margins removed. The
// stevedoring milestone moved from 2021 to 2020 on 2026-11-23 (client's "2020" image, black frame
// cropped, 1600px wide); the PNG and the old 2021 JPEG are in Company-Profile-Armada_milestones_2026-11-23.
export const milestoneImages = {
  'founding-2013': { src: milestone2013, width: 1200, height: 676 },
  'fleet-2019': { src: milestone2019, width: 856, height: 474 },
  'stevedoring-2020': { src: milestone2020Stevedoring, width: 1600, height: 831 },
  'shipping-agency-2021': { src: milestone2021ShippingAgency, width: 930, height: 651 },
  'kalimantan-2023': { src: milestone2023, width: 567, height: 444 },
  'north-sumatra-2024': { src: milestone2024NorthSumatra, width: 1070, height: 601 },
}

// Roles are translated in content/<locale>/about.js → leadership.roles.
// Portrait photos are not available yet; the page shows initials until they are.
export const leaders = [
  { id: 'veronika-rettob', name: 'Veronika Rettob', role: 'director', photo: null },
  { id: 'max-rettob', name: 'Max Rettob', role: 'commissioner', photo: null },
]

// Holding structure from the About design. `ownership` is the parent's share in percent.
// `role` is translated in content/<locale>/about.js → holding.roles; `region` is a province
// name and stays in Indonesian in every language.
export const holdingStructure = {
  id: 'ali',
  name: 'PT Armada Logistik Indonesia',
  code: 'ALI',
  role: '3pl',
  children: [
    {
      id: 'aln',
      name: 'PT Armada Lintas Nusantara',
      code: 'ALN',
      role: 'trucking',
      ownership: 96.67,
    },
    {
      id: 'asn',
      name: 'PT Armada Segara Nusantara',
      code: 'ASN',
      role: 'shipping-agency',
      ownership: 99,
    },
    {
      id: 'gsn',
      name: 'PT Gapura Segara Nusantara',
      code: 'GSN',
      role: 'stevedoring',
      ownership: 99,
      region: 'Jakarta',
      children: [
        {
          id: 'gs-nauli',
          name: 'PT Gapura Segara Nauli',
          code: 'GSNauli',
          role: 'stevedoring',
          ownership: 99.9,
          region: 'Sumatera Utara',
        },
        {
          id: 'gs-banjar',
          name: 'PT Gapura Segara Banjar',
          code: 'GSBanjar',
          role: 'stevedoring',
          ownership: 99,
          region: 'Kalimantan Selatan',
        },
      ],
    },
    {
      id: 'gsb',
      name: 'PT Gapura Segara Borneo',
      code: 'GSB',
      role: 'stevedoring',
      ownership: 99.6,
      region: 'Kalimantan Timur',
    },
  ],
}
