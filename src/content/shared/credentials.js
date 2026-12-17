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
import apbmiCardNauli from '@/assets/images/credentials/kta-apbmi-nauli-2025.jpg'
import aptrindoCard from '@/assets/images/credentials/kta-aptrindo-aln.jpg'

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
    id: 'kta-apbmi-nauli',
    association: 'apbmi',
    member: 'PT Gapura Segara Nauli',
    image: { src: apbmiCardNauli, width: 1400, height: 977 },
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
