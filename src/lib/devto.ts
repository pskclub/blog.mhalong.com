import { PHASE_PRODUCTION_BUILD } from 'next/constants'

import type { Article } from '@/lib/articles'
import { readingMinutes } from '@/lib/readingTime'

const API = 'https://dev.to/api/articles'
const USERNAME = 'pskclub'

export const DEVTO_PROFILE_URL = `https://dev.to/${USERNAME}`

const TEN_MINUTES = 600
const ONE_DAY = 86400
const MAX_ATTEMPTS = 6

// dev.to allows about 3 requests a second and answers 429 above that, which a
// build with several pages in parallel reaches easily. Wait and ask again.
async function fetchFromDevto (url: string, revalidate: number) {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, {
      next: { revalidate },
      // React reuses the answer to an identical request while it renders a
      // page. A signal opts a retry out, so that it doesn't get the 429 back.
      ...(attempt > 1 && { signal: AbortSignal.timeout(10_000) }),
    })
    if (res.status !== 429 || attempt === MAX_ATTEMPTS) return res

    const seconds = Number(res.headers.get('retry-after')) || 1
    await new Promise((resolve) =>
      // The random part keeps parallel pages from asking at the same moment.
      setTimeout(resolve, (seconds + Math.random()) * 1000),
    )
  }
}

// Without per_page dev.to returns 30 at most, and its cached copy of that
// default list can lag behind a newly published article.
export async function getArticles (): Promise<Article[]> {
  try {
    const res = await fetchFromDevto(
      `${API}?username=${USERNAME}&per_page=100`,
      TEN_MINUTES,
    )
    if (!res.ok) throw new Error(`dev.to list responded ${res.status}`)

    return await res.json()
  } catch (error) {
    // A deploy must not fail because dev.to is down. On a running site the
    // error is thrown, so Next.js keeps serving the last good page.
    if (process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD) {
      console.error(error)
      return []
    }
    throw error
  }
}

// Returns null only when dev.to says that the article does not exist.
export async function getArticle (
  slug: string,
  revalidate = TEN_MINUTES,
): Promise<Article | null> {
  const res = await fetchFromDevto(
    `${API}/${USERNAME}/${encodeURIComponent(slug)}`,
    revalidate,
  )
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`dev.to article responded ${res.status}`)

  return res.json()
}

// The list has no article text, so each text is read once a day, one at a time
// to stay under dev.to's limit. When one can't be read, its reading time is
// left out instead of being wrong.
export async function getReadingMinutes (articles: Article[]) {
  const minutes = new Map<string, number>()

  for (const { slug } of articles) {
    try {
      const article = await getArticle(slug, ONE_DAY)
      if (article) minutes.set(slug, readingMinutes(article.body_html))
    } catch (error) {
      console.error(error)
    }
  }

  return minutes
}
