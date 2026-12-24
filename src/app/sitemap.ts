import { type MetadataRoute } from 'next'

import { routing } from '@/i18n/routing'
import { getArticles } from '@/lib/devto'
import { languageAlternates, localizedUrl } from '@/lib/site'

const PAGES = ['', '/about', '/articles', '/projects', '/speaking', '/uses']

export default async function sitemap (): Promise<MetadataRoute.Sitemap> {
  const articles = await getArticles()
  const entries = [
    ...PAGES.map((path) => ({ path, lastModified: undefined })),
    ...articles.map((article) => ({
      path: `/articles/${article.slug}`,
      lastModified: article.edited_at ?? article.published_at,
    })),
  ]

  return entries.flatMap(({ path, lastModified }) =>
    routing.locales.map((locale) => ({
      url: localizedUrl(locale, path),
      lastModified,
      alternates: { languages: languageAlternates(path) },
    })),
  )
}
