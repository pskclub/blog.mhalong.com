import { use } from 'react'
import Image from 'next/image'
import clsx from 'clsx'

import { Card } from '@/components/Card'
import { SimpleLayout } from '@/components/SimpleLayout'
import logoGolang from '@/images/logos/golang.svg'
import logoIgetdorm from '@/images/logos/igetdorm.png'
import logoMhalong from '@/images/favicon.png'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { useTranslations } from 'next-intl'
import { pageMetadata } from '@/lib/site'

const projects = [
  {
    name: 'mine-core',
    description:
      'A comprehensive Golang library that provides essential building blocks for web applications, including HTTP server management, database connectivity, authentication system, file handling, and notifications.',
    link: {
      href: 'https://github.com/pskclub/mine-core',
      label: 'github.com/pskclub/mine-core',
    },
    logo: logoGolang,
  },
  {
    name: 'iGetDorm',
    description:
      'A dormitory information platform for KMITL students, helping them find accommodation near campus. The project was recognized as a top 8 finalist in Krungsri Uni Startup competition.',
    logo: logoIgetdorm,
    link: {
      href: 'https://www.facebook.com/igetdorm',
      label: 'facebook.com/igetdorm',
    },
  },
  {
    name: 'PaySync',
    description: 'แบ่งค่าอาหารอย่างยุติธรรม ไม่มีใครเสียเปรียบ',
    link: {
      href: 'https://paysync.mhalong.com',
      label: 'paysync.mhalong.com',
    },
    logo: logoMhalong,
  },
  {
    name: 'คำนวณเลขศาสตร์',
    description: 'วิเคราะห์ชื่อและนามสกุลตามหลักเลขศาสตร์และอักษรกาลกิณี',
    link: {
      href: 'https://name.mhalong.com',
      label: 'name.mhalong.com',
    },
    logo: logoMhalong,
  },
  {
    name: 'QRAFT',
    description: 'QR Generator for everyone',
    link: {
      href: 'https://qr.mhalong.com',
      label: 'qr.mhalong.com',
    },
    logo: logoMhalong,
  },
  {
    name: 'Mhalong chords',
    description: 'แอปพลิเคชันสำหรับดูคอร์ดกีตาร์และดนตรี ค้นหา เรียนรู้คอร์ดกีตาร์พร้อมแผนภาพและตำแหน่งนิ้วกดที่ละเอียด',
    link: {
      href: 'https://chords.mhalong.com',
      label: 'chords.mhalong.com',
    },
    logo: 'https://chords.mhalong.com/logo.png',
    // The logo is white, so it needs a colour behind it.
    logoBackground: 'bg-orange-500',
  }
]

function LinkIcon (props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M15.712 11.823a.75.75 0 1 0 1.06 1.06l-1.06-1.06Zm-4.95 1.768a.75.75 0 0 0 1.06-1.06l-1.06 1.06Zm-2.475-1.414a.75.75 0 1 0-1.06-1.06l1.06 1.06Zm4.95-1.768a.75.75 0 1 0-1.06 1.06l1.06-1.06Zm3.359.53-.884.884 1.06 1.06.885-.883-1.061-1.06Zm-4.95-2.12 1.414-1.415L12 6.344l-1.415 1.413 1.061 1.061Zm0 3.535a2.5 2.5 0 0 1 0-3.536l-1.06-1.06a4 4 0 0 0 0 5.656l1.06-1.06Zm4.95-4.95a2.5 2.5 0 0 1 0 3.535L17.656 12a4 4 0 0 0 0-5.657l-1.06 1.06Zm1.06-1.06a4 4 0 0 0-5.656 0l1.06 1.06a2.5 2.5 0 0 1 3.536 0l1.06-1.06Zm-7.07 7.07.176.177 1.06-1.06-.176-.177-1.06 1.06Zm-3.183-.353.884-.884-1.06-1.06-.884.883 1.06 1.06Zm4.95 2.121-1.414 1.414 1.06 1.06 1.415-1.413-1.06-1.061Zm0-3.536a2.5 2.5 0 0 1 0 3.536l1.06 1.06a4 4 0 0 0 0-5.656l-1.06 1.06Zm-4.95 4.95a2.5 2.5 0 0 1 0-3.535L6.344 12a4 4 0 0 0 0 5.656l1.06-1.06Zm-1.06 1.06a4 4 0 0 0 5.657 0l-1.061-1.06a2.5 2.5 0 0 1-3.535 0l-1.061 1.06Zm7.07-7.07-.176-.177-1.06 1.06.176.178 1.06-1.061Z"
        fill="currentColor"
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
          <Card as="li" key={project.name}>
            <div
              className={clsx(
                'relative z-10 flex h-12 w-12 items-center justify-center rounded-full shadow-md shadow-zinc-800/5 ring-1 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:ring-0',
                project.logoBackground ?? 'bg-white dark:bg-zinc-800',
              )}>
              <Image
                src={project.logo}
                width={48}
                height={48}
                alt=""
                className="h-8 w-8 rounded-full"
                unoptimized
              />
            </div>
            <h2
              className="mt-6 text-base font-semibold text-zinc-800 dark:text-zinc-100">
              <Card.Link target="_blank"
                         href={project.link.href}>{project.name}</Card.Link>
            </h2>
            <Card.Description>{project.description}</Card.Description>
            <p
              className="relative z-10 mt-6 flex text-sm font-medium text-zinc-400 transition group-hover:text-teal-500 dark:text-zinc-200">
              <LinkIcon className="h-6 w-6 flex-none"/>
              <span className="ml-2">{project.link.label}</span>
            </p>
          </Card>
        ))}
      </ul>
    </SimpleLayout>
  )
}
