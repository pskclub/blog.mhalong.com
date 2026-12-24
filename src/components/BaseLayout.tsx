import { NextIntlClientProvider } from 'next-intl'
import { Noto_Sans_Thai } from 'next/font/google'
import { Providers } from '@/app/[locale]/providers'
import { Layout } from '@/components/Layout'

const inter = Noto_Sans_Thai({
  subsets: ['latin', 'thai'],
  display: 'swap',
})

export default function BaseLayout ({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: string;
}) {
  return (
    <html lang={locale} className={'h-full antialiased ' + inter.className}
          suppressHydrationWarning>
    <body className="flex h-full bg-zinc-50 dark:bg-black">
    <NextIntlClientProvider>
      <Providers>
        <div className="flex w-full">
          <Layout>{children}</Layout>
        </div>
      </Providers>
    </NextIntlClientProvider>
    </body>
    </html>
  )
}
