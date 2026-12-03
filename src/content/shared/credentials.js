import apbmiLogo from '@/assets/images/associations/apbmi.jpg'
import aptrindoLogo from '@/assets/images/associations/aptrindo.png'
import isaaLogo from '@/assets/images/associations/isaa.jpg'
import imsbcCertificate from '@/assets/images/credentials/imsbc-certificate.jpg'
import foremanCertificate from '@/assets/images/credentials/foreman-loading-unloading-certificate.jpg'
import halalCertificate from '@/assets/images/credentials/halal-certificate-ali.jpg'
import shippingAgencyCertificate from '@/assets/images/credentials/shipping-agency-certificate-updated.jpg'
import isaaCertificate from '@/assets/images/credentials/isaa-membership-certificate.jpg'
import apbmiCardGsb from '@/assets/images/credentials/kta-apbmi-gsb-2023.jpg'
import apbmiCard from '@/assets/images/credentials/kta-apbmi-gsn-2026.jpg'
import aptrindoCard from '@/assets/images/credentials/kta-aptrindo-aln.jpg'

// Certificate images show only the certificate page, not competency-unit pages. The IMSBC
// and shipping agency certificates have each holder's place and date of birth (and photo,
// where there is one) softly blurred; the holder's name remains visible.
// Names are translated in content/<locale>/credentials.js, keyed by `id`.
// The halal certificate belongs to the company (holder = the PT), the others to individual
// staff. Its image is page 1 of "SERTIFIKAT HALAL ALI.pdf" (supplied 2026-11-23) rendered to
// JPEG; the attachment page is left out, like the competency pages of the staff certificates.
// BPJPH certificate, issued 18 Oktober 2024, product: distribution services.
// Scannable codes are blurred on the halal and shipping agency certificates, and both
// barcodes are blurred on the foreman certificate so they cannot be scanned.
// Handwritten signatures on the IMSBC and foreman certificates are softly blurred.
export const certifications = [
  {
    id: 'halal',
    type: 'sertifikasi',
    holder: 'PT Armada Logistik Indonesia',
    issuer: 'Badan Penyelenggara Jaminan Produk Halal (BPJPH)',
    image: { src: halalCertificate, width: 1400, height: 1981 },
  },
  {
    id: 'imsbc',
    type: 'sertifikasi',
    holder: 'Victor George Aibekob',
    issuer: 'PT Insan Samudra Asasta Abadi',
    image: { src: imsbcCertificate, width: 1600, height: 1132 },
  },
  {
    id: 'shipping-agency',
    type: 'sertifikasi',
    holder: 'Henny Masbulan Anastasia',
    issuer: 'PT Insan Samudra Asasta Abadi',
    image: { src: shippingAgencyCertificate, width: 1600, height: 1132 },
  },
  {
    id: 'foreman-loading-unloading',
    type: 'sertifikasi',
    holder: 'Victor George Aibekob',
    issuer: 'Lembaga Sertifikasi Profesi Pelabuhan',
    image: { src: foremanCertificate, width: 1323, height: 1871 },
  },
]

// `fullName` is the association's official name (as on its logo and documents), so it is not
// translated. APTRINDO uses the clean PNG logo; the older JPG copy carried a news-site watermark.
export const associations = [
  {
    id: 'apbmi',
    type: 'asosiasi',
    name: 'APBMI',
    fullName: 'Asosiasi Perusahaan Bongkar Muat Indonesia',
    logo: { src: apbmiLogo, width: 599, height: 511 },
    members: ['PT Gapura Segara Nusantara', 'PT Gapura Segara Borneo', 'PT Gapura Segara Nauli'],
  },
  {
    id: 'isaa',
    type: 'asosiasi',
    name: 'ISAA',
    fullName: 'Indonesia Shipping Agencies Association',
    logo: { src: isaaLogo, width: 225, height: 225 },
    members: ['PT Armada Segara Nusantara'],
  },
  {
    id: 'aptrindo',
    type: 'asosiasi',
    name: 'APTRINDO',
    fullName: 'Asosiasi Pengusaha Truk Indonesia',
    logo: { src: aptrindoLogo, width: 618, height: 615 },
    members: ['PT Armada Lintas Nusantara'],
  },
]

// Membership documents, shown under each association on /credential (a member without one is
// listed with a "not available yet" note). Matched to a member by
// `association` + `member` (must equal the name in associations[].members). Names of the
// documents are in content/<locale>/credentials.js.
// The APBMI GSN card is rendered from 6.CREDENTIALS/ASSOCIATION/KTA GSN 2026 (3).pdf.
// Its member number prefix, leader name, SIUPBM number, NPWP, address, holder photo, and
// signers' names and handwritten signatures are blurred.
// The APTRINDO card is rendered from 6.CREDENTIALS/ASSOCIATION/KTA_261117143304452.pdf.
// Its member number prefix, SIUP/NIB, NPWP, phone, address, QR code, and signers' names are
// blurred, along with the handwritten signatures. The email field contains only a dash.
// The 2023 APBMI card of PT Gapura Segara Borneo (6.CREDENTIALS/ASSOCIATION/KTA APBMI GSB 2023.png)
// has the same fields blurred as the GSN card.
// The ISAA card also has its member number prefix, permit number, address, person in charge,
// QR code, signers' names, and handwritten signatures blurred.
export const membershipDocuments = [
  {
    id: 'kta-apbmi-gsn',
    association: 'apbmi',
    member: 'PT Gapura Segara Nusantara',
    image: { src: apbmiCard, width: 1400, height: 990 },
  },
  {
    id: 'kta-apbmi-gsb',
    association: 'apbmi',
    member: 'PT Gapura Segara Borneo',
    image: { src: apbmiCardGsb, width: 1068, height: 746 },
  },
  {
    id: 'isaa-asn',
    association: 'isaa',
    member: 'PT Armada Segara Nusantara',
    image: { src: isaaCertificate, width: 1400, height: 990 },
  },
  {
    id: 'kta-aptrindo-aln',
    association: 'aptrindo',
    member: 'PT Armada Lintas Nusantara',
    image: { src: aptrindoCard, width: 1684, height: 1190 },
  },
]
