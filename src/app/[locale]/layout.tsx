import { type Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import BaseLayout from '@/components/BaseLayout'
import { pageMetadata, SITE_URL } from '@/lib/site'

export function generateStaticParams () {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata ({ params: { locale } }: {
  params: { locale: string }
}): Promise<Metadata> {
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
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  // Ensure that the incoming `locale` is valid
  if (!routing.locales.includes(locale as any)) {
    notFound()
  }

  // Enable static rendering
  setRequestLocale(locale || 'en')

  return (
    <BaseLayout locale={locale}>{children}</BaseLayout>
  )
}
