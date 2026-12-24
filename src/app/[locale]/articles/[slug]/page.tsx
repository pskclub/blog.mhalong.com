import { type Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'

import { ArticleLayout } from '@/components/ArticleLayout'
import { getArticle } from '@/lib/devto'
import { pageMetadata, SITE_NAME } from '@/lib/site'

interface PageProps {
  params: Promise<{
    locale: string
    slug: string
  }>
}

// Each article page is built on its first visit and then kept, so a slow or
// failing dev.to does not take down pages that were already read.
export function generateStaticParams () {
  return []
}

export async function generateMetadata ({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params
  const article = await getArticle(slug)
  if (!article) return {}

  const metadata = pageMetadata({
    locale,
    path: `/articles/${slug}`,
    title: article.title,
    description: article.description,
  })
  const images = article.cover_image
    ? [{ url: article.cover_image, alt: article.title }]
    : metadata.openGraph?.images

  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: 'article',
      publishedTime: article.published_at,
      authors: [SITE_NAME],
      images,
    },
    twitter: { ...metadata.twitter, images },
  }
}

export default async function ArticlePage ({ params }: PageProps) {
  const { locale, slug } = await params
  setRequestLocale(locale)

  const article = await getArticle(slug)
  if (!article) notFound()

  return <ArticleLayout article={article}/>
}
