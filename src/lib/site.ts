import { type Metadata } from 'next'

import { type Locale, routing } from '@/i18n/routing'

export const SITE_URL = 'https://mhalong.com'
export const SITE_NAME = 'Passakon Puttasuwan'
export const SHARE_IMAGE = {
  url: '/og.jpg',
  width: 1200,
  height: 630,
  alt: SITE_NAME,
}

// `path` has no locale: '' for the home page, '/about' for the about page.
export function localizedUrl (locale: string, path = '') {
  return `${SITE_URL}/${locale}${path}`
}

export function languageAlternates (path = '') {
  return Object.fromEntries(
    routing.locales.map((locale: Locale) => [locale, localizedUrl(locale, path)]),
  )
}

export function pageMetadata ({
  locale,
  path = '',
  title,
  description,
}: {
  locale: string
  path?: string
  title?: string
  description: string
}): Metadata {
  const shareTitle = title ? `${title} - ${SITE_NAME}` : SITE_NAME

  return {
    ...(title && { title }),
    description,
    alternates: {
      canonical: localizedUrl(locale, path),
      languages: languageAlternates(path),
    },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: locale === 'th' ? 'th_TH' : 'en_US',
      url: localizedUrl(locale, path),
      title: shareTitle,
      description,
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: shareTitle,
      description,
      images: [SHARE_IMAGE.url],
    },
  }
}
