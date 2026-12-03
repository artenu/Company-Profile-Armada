import heroBarge from '@/assets/images/home/hero-barge.jpg'
import heroPort from '@/assets/images/home/hero-port.jpg'
import heroVessel from '@/assets/images/home/hero-vessel.jpg'
import customs2 from '@/assets/images/services/customs-clearance-2.jpg'
import customs3 from '@/assets/images/services/customs-clearance-3.jpg'
import customsInspection from '@/assets/images/services/customs-clearance-inspection.jpg'
import freight1 from '@/assets/images/services/freight-forwarding-1.jpg'
import freight2 from '@/assets/images/services/freight-forwarding-2.jpg'
import freight3 from '@/assets/images/services/freight-forwarding-3.jpg'
import freightMain from '@/assets/images/services/freight-forwarding-main.jpg'
import headerTruck from '@/assets/images/services/header-truck.jpg'
import land1 from '@/assets/images/services/land-transportation-1.jpg'
import land2 from '@/assets/images/services/land-transportation-2.jpg'
import land3 from '@/assets/images/services/land-transportation-3.jpg'
import land4 from '@/assets/images/services/land-transportation-4.jpg'
import shipping2 from '@/assets/images/services/shipping-agency-2.jpg'
import stevedoring1 from '@/assets/images/services/stevedoring-1.jpg'
import stevedoring2 from '@/assets/images/services/stevedoring-2.jpg'
import stevedoring3 from '@/assets/images/services/stevedoring-3.jpg'
import stevedoring4 from '@/assets/images/services/stevedoring-4.jpg'
import logistics1 from '@/assets/images/services/3pl-logistics-1.jpg'
import logistics2 from '@/assets/images/services/3pl-logistics-2.jpg'
import logistics3 from '@/assets/images/services/3pl-logistics-3.jpg'
import warehousingBulkStorage from '@/assets/images/services/warehousing-bulk-storage.jpg'
import warehousing1 from '@/assets/images/services/warehousing-1.jpg'
import warehousing2 from '@/assets/images/services/warehousing-2.jpg'
import warehousing3 from '@/assets/images/services/warehousing-3.jpg'

// Photos for the Services pages. assets/images/services/<slug>-<n>.jpg are 3.SERVICES/<folder>/<n>.png,
// sharpened to 4K (2026-11-18), then resized to 1920px on the long side and saved as JPEG (q82).
// The 4K files are kept outside the project in Company-Profile-Armada_services-4k_2026-11-18. Files that were byte-identical copies (OUR SERVICES/*, and some
// 4.png = 1.png) are not duplicated; the same import is reused instead.
//
// Per slug:
// - `card`: the "Our Services" card (Freight Forwarding uses the supplied 5.png asset)
// - `cover`: the large photo beside the title on the detail page
// - `gallery`: three photos; `id` keys the alt text and caption in content/<locale>/services.js
const photo = (src, width, height) => ({ src, width, height })

const LOGISTICS_1 = photo(logistics1, 1920, 1080)
const FREIGHT_MAIN = photo(freightMain, 1920, 1084)
// land-transportation-1 and stevedoring-4 are AI-rendered versions of the originals (1536px),
// see media.js.
const LAND_1 = photo(land1, 1536, 1024)
const WAREHOUSING_1 = photo(warehousing1, 1080, 1920)
const WAREHOUSING_2 = photo(warehousing2, 1920, 1080)
// Client photo supplied 2026-12-01 for the main Customs Clearance image and inspection gallery.
const CUSTOMS_INSPECTION = photo(customsInspection, 1086, 1448)
const SHIPPING_1 = photo(freight1, 1920, 1080)
const STEVEDORING_1 = photo(stevedoring1, 1920, 1440)

export const serviceMedia = {
  '3pl-logistics': {
    card: LOGISTICS_1,
    cover: LOGISTICS_1,
    gallery: [
      { id: 'storage', ...LOGISTICS_1 },
      { id: 'order-handling', ...photo(logistics2, 1920, 1080) },
      { id: 'stock-control', ...photo(logistics3, 1920, 1280) },
    ],
  },
  'freight-forwarding': {
    card: FREIGHT_MAIN,
    cover: FREIGHT_MAIN,
    gallery: [
      { id: 'container-shipping', ...photo(freight2, 1920, 1080) },
      { id: 'container-fleet', ...photo(land2, 1920, 1440) },
      { id: 'container-haulage', ...LAND_1 },
    ],
  },
  'land-transportation': {
    card: LAND_1,
    cover: photo(land4, 1439, 1920),
    gallery: [
      { id: 'port-haulage', ...LAND_1 },
      { id: 'fleet', ...photo(land2, 1920, 1440) },
      { id: 'door-to-door', ...photo(land3, 1920, 1602) },
    ],
  },
  warehousing: {
    card: WAREHOUSING_1,
    cover: photo(warehousingBulkStorage, 1448, 1086),
    gallery: [
      { id: 'indoor-storage', ...WAREHOUSING_1 },
      { id: 'port-access', ...WAREHOUSING_2 },
      { id: 'dispatch', ...photo(warehousing3, 1920, 1080) },
    ],
  },
  'customs-clearance': {
    card: CUSTOMS_INSPECTION,
    cover: CUSTOMS_INSPECTION,
    gallery: [
      { id: 'inspection', ...CUSTOMS_INSPECTION },
      { id: 'supervision', ...photo(customs2, 1448, 1086) },
      { id: 'documentation', ...photo(customs3, 1920, 1757) },
    ],
  },
  'shipping-agency': {
    card: SHIPPING_1,
    cover: SHIPPING_1,
    gallery: [
      { id: 'vessel-at-berth', ...SHIPPING_1 },
      { id: 'coordination', ...photo(shipping2, 1920, 1440) },
      { id: 'vessel-at-sea', ...photo(freight3, 1920, 1440) },
    ],
  },
  stevedoring: {
    card: STEVEDORING_1,
    // AI-rendered version of the original (1536px); the PNG is in the services-4k backup folder.
    cover: photo(stevedoring4, 1536, 1024),
    gallery: [
      { id: 'barge-transfer', ...photo(stevedoring2, 1920, 1440) },
      { id: 'round-the-clock', ...photo(stevedoring3, 1920, 1058) },
      { id: 'bulk-handling', ...STEVEDORING_1 },
    ],
  },
}

// Decorative strip at the top of /services (3.SERVICES/MAIN/1–4: barge, port, truck, vessel).
export const servicesHeaderImages = [
  { id: 'barge', ...photo(heroBarge, 1448, 1086) },
  { id: 'port', ...photo(heroPort, 1672, 941) },
  { id: 'truck', ...photo(headerTruck, 1439, 1920) },
  { id: 'vessel', ...photo(heroVessel, 1672, 941) },
]
