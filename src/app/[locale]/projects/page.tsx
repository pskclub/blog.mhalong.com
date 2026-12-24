import { use } from 'react'
import { useTranslations } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { ProjectCard } from '@/components/ProjectCard'
import { SimpleLayout } from '@/components/SimpleLayout'
import { projects } from '@/lib/projects'
import { pageMetadata } from '@/lib/site'

export async function generateMetadata ({ params }: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale })

  return pageMetadata({
    locale,
    path: '/projects',
    title: t('menu.projects'),
    description: t('projects.title'),
  })
}

export default function Projects ({ params }: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = use(params)
  setRequestLocale(locale)
  const t = useTranslations('projects')
  return (
    <SimpleLayout
      title={t("title")}
      intro={t("intro")}
    >
      <ul
        role="list"
        className="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </ul>
    </SimpleLayout>
  )
}
