import heroCoalBarge from '@/assets/images/home/hero-coal-barge.jpg'
import heroPortTeam from '@/assets/images/home/hero-port-team.jpg'
import thirdPartyLogistics from '@/assets/images/services/3pl-logistics-1.jpg'
import customsClearance from '@/assets/images/services/customs-clearance-inspection.jpg'
import freightForwarding from '@/assets/images/services/freight-forwarding-main.jpg'
import landTransportation from '@/assets/images/services/land-transportation-2.jpg'
import shippingAgency2 from '@/assets/images/services/shipping-agency-2.jpg'
import stevedoring from '@/assets/images/services/stevedoring-2.jpg'
import stevedoringGrab from '@/assets/images/services/stevedoring-4.jpg'
import warehousing from '@/assets/images/services/warehousing-2.jpg'
import networkMapImage from '@/assets/images/network/network-map-updated.png'
import contactBandPhoto from '@/assets/images/services/land-transportation-1.jpg'
import contactBannerImage from '@/assets/images/contact/contact-banner.jpg'
import armadaTruckMobile from '@/assets/images/home/armada-truck-mobile.jpg'
import portTeamMobile from '@/assets/images/home/hero-port-team-mobile.jpg'
import tongkangMobile from '@/assets/images/home/tongkang-mobile.jpg'
import tugBoatMobile from '@/assets/images/home/tugboat-mobile.jpg'
import warehouseMobile from '@/assets/images/home/warehousing-mobile.jpg'

// Images that are the same in every language. Alt text lives in content/<locale>/.

// Hero slideshow, in display order; the first slide loads with high priority. Coal barge and port
// team are 1.HOME/MAIN/HERO photos sharpened with ChatGPT (2026-11-18) and saved as JPEG q82; the
// PNGs are kept outside the project in Company-Profile-Armada_home-sharpened-png_2026-11-18. The
// truck under the gantry crane, the grab unloading a ship and the warehouse are the same (sharpened)
// photos as the Services pages (see serviceMedia.js).
// The truck opens the slideshow and the stevedoring grab replaced the ship photo (2026-11-18).
export const heroSlides = [
  {
    id: 'truck',
    src: contactBandPhoto,
    width: 1536,
    height: 1024,
    mobile: { src: armadaTruckMobile, width: 900, height: 1600 },
  },
  {
    id: 'stevedoring',
    src: stevedoringGrab,
    width: 1536,
    height: 1024,
    mobile: { src: tugBoatMobile, width: 900, height: 1600 },
  },
  {
    id: 'warehouse',
    src: thirdPartyLogistics,
    width: 1920,
    height: 1080,
    mobile: { src: warehouseMobile, width: 900, height: 1600 },
  },
  {
    id: 'coal-barge',
    src: heroCoalBarge,
    width: 1672,
    height: 941,
    mobile: { src: tongkangMobile, width: 900, height: 1600 },
  },
  {
    id: 'port-team',
    src: heroPortTeam,
    width: 1672,
    height: 941,
    mobile: { src: portTeamMobile, width: 900, height: 1600 },
  },
]

// Home mosaic, keyed by service slug (content/<locale>/services.js). Same subjects as the Home
// design, taken from assets/images/services/*.jpg; Freight Forwarding uses the supplied 5.png asset.
export const serviceImages = {
  '3pl-logistics': { src: thirdPartyLogistics, width: 1920, height: 1080 },
  'freight-forwarding': { src: freightForwarding, width: 1920, height: 1084 },
  'land-transportation': { src: landTransportation, width: 1920, height: 1440 },
  warehousing: { src: warehousing, width: 1920, height: 1080 },
  'customs-clearance': { src: customsClearance, width: 1086, height: 1448 },
  'shipping-agency': { src: shippingAgency2, width: 1920, height: 1016 },
  stevedoring: { src: stevedoring, width: 1920, height: 1440 },
}

// Numbered pins match content/shared/network.js → networkLocations (same order).
// Updated location infographic, cropped above its built-in cards because the page renders
// location cards separately. Shown on Home and /network.
export const networkMap = { src: networkMapImage, width: 1760, height: 660 }

// Contact band above the footer (features/contact/ContactCta.jsx): an Armada truck under a port
// gantry crane. Since 2026-11-18 an AI-rendered version of 3.SERVICES/Land Tranpotation/1.png
// (1536px), replaced the same day by a version with the standard Armada logo on the cab
// (PNG: land-transportation-1-armada-logo.png in Company-Profile-Armada_services-4k_2026-11-18).
// The truck sits on the left.
export const contactImage = { src: contactBandPhoto, width: 1536, height: 1024 }

// Banner behind the /careers title: the port team photo of the Home slideshow (people at work).
export const careersBanner = { src: heroPortTeam, width: 1672, height: 941 }

// Banner behind the /contact title (8.CONTACT/BANNER CONTACT.png re-encoded as JPEG). Its left
// side is a dark gradient made for text.
export const contactBanner = { src: contactBannerImage, width: 1916, height: 821 }
