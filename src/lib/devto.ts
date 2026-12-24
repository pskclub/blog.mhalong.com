import { PHASE_PRODUCTION_BUILD } from 'next/constants'

import type { Article } from '@/lib/articles'
import { readingMinutes } from '@/lib/readingTime'

const API = 'https://dev.to/api/articles'
const USERNAME = 'pskclub'

export const DEVTO_PROFILE_URL = `https://dev.to/${USERNAME}`

const TEN_MINUTES = 600
const ONE_DAY = 86400

// Without per_page dev.to returns 30 at most, and its cached copy of that
// default list can lag behind a newly published article.
export async function getArticles (): Promise<Article[]> {
  try {
    const res = await fetch(`${API}?username=${USERNAME}&per_page=100`, {
      next: { revalidate: TEN_MINUTES },
    })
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
  const res = await fetch(`${API}/${USERNAME}/${encodeURIComponent(slug)}`, {
    next: { revalidate },
  })
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`dev.to article responded ${res.status}`)

  return res.json()
}

// The list has no article text, so each text is read once a day. When one
// can't be read, its reading time is left out instead of being wrong.
export async function getReadingMinutes (articles: Article[]) {
  const minutes = new Map<string, number>()
  const queue = [...articles]

  async function worker () {
    for (let next = queue.shift(); next; next = queue.shift()) {
      try {
        const article = await getArticle(next.slug, ONE_DAY)
        if (article) minutes.set(next.slug, readingMinutes(article.body_html))
      } catch (error) {
        console.error(error)
      }
    }
  }
  await Promise.all([worker(), worker(), worker()])

  return minutes
}
