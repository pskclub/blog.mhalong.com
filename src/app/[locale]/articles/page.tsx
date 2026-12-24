import { use } from 'react'
import { SimpleLayout } from '@/components/SimpleLayout'
import { ArticleList } from '@/components/ArticleList'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { useTranslations } from 'next-intl'
import { pageMetadata } from '@/lib/site'

export async function generateMetadata ({ params }: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale })

  return pageMetadata({
    locale,
    path: '/articles',
    title: t('menu.articles'),
    description: t('articles.title'),
  })
}

export default function ArticlesIndex ({ params }: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = use(params)
  setRequestLocale(locale)
  const t = useTranslations('articles')
  return (
    <SimpleLayout
      title={t("title")}
      intro={t("intro")}
    >
      <div className="md:border-l md:border-zinc-100 md:pl-6 md:dark:border-zinc-700/40">
        <div className="flex max-w-3xl flex-col space-y-16">
          <ArticleList isMain={true}/>
        </div>
      </div>
    </SimpleLayout>
  )
}
