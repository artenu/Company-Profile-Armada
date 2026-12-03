// Formatting helpers. `intlLocale` is a BCP 47 tag (content/<locale>/meta.js → intlLocale).

// 99.6 → "99.60%" (en-US) / "99,60%" (id-ID).
export function formatPercent(value, intlLocale) {
  return new Intl.NumberFormat(intlLocale, {
    style: 'percent',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value / 100)
}

// "2026-11-13" → "November 13, 2026" / "13 November 2026". Returns null for anything that is not
// an ISO date (for example an "[ISI: ...]" placeholder), so callers can leave the date out.
export function formatDate(isoDate, intlLocale) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return null
  const [year, month, day] = isoDate.split('-').map(Number)
  return new Intl.DateTimeFormat(intlLocale, { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(Date.UTC(year, month - 1, day)),
  )
}
