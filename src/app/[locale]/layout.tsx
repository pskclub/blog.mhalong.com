import { type Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import BaseLayout from '@/components/BaseLayout'
import { pageMetadata, SITE_URL } from '@/lib/site'

export function generateStaticParams () {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata ({ params }: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'home' })

  return {
    metadataBase: new URL(SITE_URL),
    ...pageMetadata({ locale, description: t('description') }),
    title: {
      template: '%s - I’m Passakon, A Software Engineer & Full Stack Developer',
      default:
        'Passakon Puttasuwan - Software Engineer & Full Stack Developer',
    },
  }
}

export default async function RootLayout ({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params
  // Ensure that the incoming `locale` is valid
  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  // Enable static rendering
  setRequestLocale(locale)

  return (
    <BaseLayout locale={locale}>{children}</BaseLayout>
  )
}
