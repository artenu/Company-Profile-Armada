export function toTelHref(phone) {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}

export function toWhatsAppHref(number) {
  return `https://wa.me/${number.replace(/\D/g, '')}`
}

// `subject` and `body` are optional and pre-fill the visitor's email app.
export function toMailHref(email, { subject, body } = {}) {
  const params = new URLSearchParams()
  if (subject) params.set('subject', subject)
  if (body) params.set('body', body)
  // URLSearchParams encodes spaces as "+", which mail apps show literally; use %20 instead.
  const query = params.toString().replaceAll('+', '%20')
  return query ? `mailto:${email}?${query}` : `mailto:${email}`
}
