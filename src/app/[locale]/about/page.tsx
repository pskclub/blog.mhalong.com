import { use } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import {
  FacebookIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
} from '@/components/SocialIcons'
import portraitImage from '@/images/portrait.jpg'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { useTranslations } from 'next-intl'
import { pageMetadata } from '@/lib/site'

function SocialLink ({
  className,
  href,
  children,
  icon: Icon,
}: {
  className?: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  children: React.ReactNode
}) {
  return (
    <li className={clsx(className, 'flex')}>
      <Link
        href={href}
        target={'_blank'}
        className="group flex text-sm font-medium text-zinc-800 transition hover:text-teal-700 dark:text-zinc-200 dark:hover:text-teal-400"
      >
        <Icon
          className="h-6 w-6 flex-none fill-zinc-500 transition group-hover:fill-teal-700 dark:group-hover:fill-teal-400"/>
        <span className="ml-4">{children}</span>
      </Link>
    </li>
  )
}

function MailIcon (props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M6 5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H6Zm.245 2.187a.75.75 0 0 0-.99 1.126l6.25 5.5a.75.75 0 0 0 .99 0l6.25-5.5a.75.75 0 0 0-.99-1.126L12 12.251 6.245 7.187Z"
      />
    </svg>
  )
}

export async function generateMetadata ({ params }: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale })

  return pageMetadata({
    locale,
    path: '/about',
    title: t('menu.about'),
    description: t('about.intro.p1'),
  })
}

export default function About ({ params }: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = use(params)
  setRequestLocale(locale)
  const t = useTranslations('about')
  return (
    <Container className="mt-16 sm:mt-24">
      <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <div className="lg:pl-20">
          <div className="max-w-xs px-2.5 lg:max-w-none">
            <Image
              src={portraitImage}
              alt=""
              sizes="(min-width: 1024px) 32rem, 20rem"
              className="aspect-square rotate-3 rounded-2xl bg-zinc-100 object-cover dark:bg-zinc-800"
            />
          </div>
        </div>
        <div className="lg:order-first lg:row-span-2">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-800 sm:text-4xl sm:leading-tight dark:text-zinc-100">
            {t("title")}
          </h1>
          <div className="mt-6 space-y-7 text-base text-zinc-600 dark:text-zinc-400">
            <p>{t("intro.p1")}</p>
            <p>{t("intro.p2")}</p>
            <h2 className="font-bold text-xl">{t("whatIDo.title")}</h2>
            <p>{t("whatIDo.intro")}</p>
            <ul className="list-disc pl-8">
              <li>{t("whatIDo.skills.backend")}</li>
              <li>{t("whatIDo.skills.frontend")}</li>
              <li>{t("whatIDo.skills.devops")}</li>
              <li>{t("whatIDo.skills.database")}</li>
              <li>{t("whatIDo.skills.leadership")}</li>
            </ul>
            <h2 className="font-bold text-xl">{t("beyondCoding.title")}</h2>
            <p>{t("beyondCoding.content")}</p>
            <blockquote className="text-xl italic font-semibold">
              <p>{t("quote")}</p>
            </blockquote>
            <h2 className="font-bold text-xl">{t("connect.title")}</h2>
            <p>{t("connect.content")}</p>
          </div>
        </div>
        <div className="lg:pl-20">
          <ul role="list">
            <SocialLink href="https://www.facebook.com/mhalongcom" icon={FacebookIcon} className="mt-4">
              {t("social.facebook")}
            </SocialLink>
            <SocialLink href="https://www.instagram.com/pskclub" icon={InstagramIcon} className="mt-4">
              {t("social.instagram")}
            </SocialLink>
            <SocialLink href="https://github.com/pskclub" icon={GitHubIcon} className="mt-4">
              {t("social.github")}
            </SocialLink>
            <SocialLink href="https://www.linkedin.com/in/pskclub/" icon={LinkedInIcon} className="mt-4">
              {t("social.linkedin")}
            </SocialLink>
            <SocialLink
              href="mailto:passakon_p@hotmail.com"
              icon={MailIcon}
              className="mt-8 border-t border-zinc-100 pt-8 dark:border-zinc-700/40"
            >
              passakon_p@hotmail.com
            </SocialLink>
          </ul>
        </div>
      </div>
    </Container>
  )
}
