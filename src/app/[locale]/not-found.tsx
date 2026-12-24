import { useTranslations } from 'next-intl'

import { Button } from '@/components/Button'
import { Container } from '@/components/Container'

export default function NotFound () {
  const t = useTranslations('notFound')

  return (
    <Container className="flex h-full items-center pt-16 sm:pt-32">
      <div className="flex flex-col items-center text-center">
        <p className="text-base font-semibold text-zinc-500 dark:text-zinc-400">
          404
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
          {t('title')}
        </h1>
        <p className="mt-4 text-base text-zinc-600 dark:text-zinc-400">
          {t('description')}
        </p>
        <Button href="/" variant="secondary" className="mt-4">
          {t('home')}
        </Button>
      </div>
    </Container>
  )
}
