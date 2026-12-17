// Labels for credentials: the Home sections and /credential. Items (images, issuers, members)
// live in content/shared/credentials.js, keyed by id.
export const credentials = {
  // Title of the /credential page. The sections below have their own headings.
  page: {
    eyebrow: 'Credentials',
    title: 'Certificates & Memberships',
    intro:
      'Our halal certificate, training certificates held by Armada staff, and the industry associations Armada companies belong to.',
  },
  certifications: {
    eyebrow: 'Credentials',
    // The company's halal certificate plus training certificates of individual staff.
    title: 'Certifications',
    holderLabel: 'CH',
    intro:
      'The halal certificate for our distribution services, and training certificates held by Armada staff: IMSBC Code cargo handling, shipping agency, and loading and unloading foreman competence.',
    carouselLabel: 'Armada certificates',
    goToSlide: 'Go to certificate',
    previousSlide: 'Previous certificate',
    nextSlide: 'Next certificate',
    pauseSlide: 'Pause automatic scrolling',
    resumeSlide: 'Resume automatic scrolling',
    names: {
      halal: 'Halal Certificate',
      imsbc: 'IMSBC Certificate',
      'shipping-agency': 'Shipping Agency Certificate',
      'foreman-loading-unloading': 'Foreman of Loading and Unloading',
    },
  },
  associations: {
    eyebrow: 'Memberships',
    title: 'Association Memberships',
    intro:
      'Armada companies are members of the Indonesian associations for stevedoring, shipping agency, and trucking companies.',
    carouselLabel: 'Association memberships',
    goToSlide: 'Go to association',
    previousSlide: 'Previous association',
    nextSlide: 'Next association',
    membersLabel: 'Member companies',
    logoAlt: {
      apbmi: 'APBMI logo',
      isaa: 'ISAA logo',
      aptrindo: 'APTRINDO logo',
    },
  },
  documents: {
    goToSlide: 'Go to document',
    previousSlide: 'Previous document',
    nextSlide: 'Next document',
    names: {
      'kta-apbmi-gsn': 'APBMI membership card',
      'kta-apbmi-gsb': 'APBMI membership card',
      'kta-apbmi-nauli': 'APBMI membership card',
      'isaa-asn': 'ISAA certificate of membership',
      'kta-aptrindo-aln': 'APTRINDO membership card',
    },
  },
  viewer: {
    open: 'View larger',
    close: 'Close',
  },
}
