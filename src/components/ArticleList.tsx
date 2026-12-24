import type { Article } from '@/lib/articles'
import { Card } from '@/components/Card'
import { DEVTO_PROFILE_URL, getArticles, getReadingMinutes } from '@/lib/devto'
import { formatDate } from '@/lib/formatDate'
import { useLocale, useTranslations } from 'next-intl'

type ArticleProps = {
  article: Article
  minutes?: number
}

function Article ({ article, minutes }: ArticleProps) {
  const t = useTranslations('articles')
  const locale = useLocale()
  return (
    <Card as="article">
      <Card.Title href={`/articles/${article.slug}`}>
        {article.title}
      </Card.Title>
      <Card.Eyebrow as="time" dateTime={article.published_at} decorate>
        {formatDate(article.published_at, locale)}
      </Card.Eyebrow>
      <Card.Description>{article.description}</Card.Description>
      {article.tag_list &&
        <div className={'flex flex-wrap gap-3 mt-3 relative'}>
          {(article.tag_list || []).map((v) => <span key={v}
                                                     className="inline-flex items-center text-xs font-medium">#{v}</span>)
          }
        </div>}
      <div className={'flex justify-between items-end w-full'}>
        <Card.Cta>{t('read')}</Card.Cta>
        {minutes && <p
          className={'text-xs text-zinc-600 dark:text-zinc-400 relative'}>{minutes} {t('min_read')}</p>}
      </div>
    </Card>
  )
}

function ArticleMain ({ article, minutes }: ArticleProps) {
  const t = useTranslations('articles')
  const locale = useLocale()
  return (
    <article className="md:grid md:grid-cols-4 md:items-baseline">
      <Card className="md:col-span-3">
        <Card.Title href={`/articles/${article.slug}`}>
          {article.title}
        </Card.Title>
        <Card.Eyebrow
          as="time"
          dateTime={article.published_at}
          className="md:hidden"
          decorate
        >
          {formatDate(article.published_at, locale)}
        </Card.Eyebrow>
        <Card.Description>{article.description}</Card.Description>
        {article.tag_list &&
          <div className={'flex gap-3 mt-3 flex-wrap relative'}>
            {(article.tag_list || []).map((v) => <span
              key={v}
              className="inline-flex items-center text-xs font-medium">#{v}</span>)
            }
          </div>}
        <div className={'flex justify-between items-end w-full'}>
          <Card.Cta>{t('read')}</Card.Cta>
          {minutes && <p
            className={'text-xs text-zinc-600 dark:text-zinc-400 relative'}>{minutes} {t('min_read')}</p>}
        </div>
      </Card>
      <Card.Eyebrow
        as="time"
        dateTime={article.published_at}
        className="mt-1 hidden md:block"
      >
        {formatDate(article.published_at, locale)}
      </Card.Eyebrow>
    </article>
  )
}

function NoArticles () {
  const t = useTranslations('articles')
  return (
    <a href={DEVTO_PROFILE_URL}
       className="text-sm font-medium text-zinc-800 underline dark:text-zinc-200">
      {t('empty')}
    </a>
  )
}

export async function ArticleList ({ max, isMain }: {
  max?: number,
  isMain?: boolean
}) {
  const articles = (await getArticles()).slice(0, max)
  if (articles.length === 0) return <NoArticles/>

  const minutes = await getReadingMinutes(articles)
  const Item = isMain ? ArticleMain : Article

  return articles.map((article) => (
    <Item key={article.id} article={article} minutes={minutes.get(article.slug)}/>
  ))
}
