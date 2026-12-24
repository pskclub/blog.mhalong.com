// Thai months with the same calendar years as the rest of the site (2026, not 2569)
const INTL_LOCALES: Record<string, string> = {
  en: 'en-US',
  th: 'th-TH-u-ca-gregory-nu-latn',
}

function format (
  value: string,
  locale: string,
  options: Intl.DateTimeFormatOptions,
) {
  return new Date(value).toLocaleDateString(INTL_LOCALES[locale] ?? locale, {
    ...options,
    timeZone: 'UTC',
  })
}

export function formatDate (value: string, locale: string) {
  return format(value, locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

// '2024-10' becomes 'Oct 2024' or 'ต.ค. 2024'
export function formatMonth (value: string, locale: string) {
  return format(value, locale, { month: 'short', year: 'numeric' })
}
