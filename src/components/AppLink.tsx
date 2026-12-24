import { type ComponentPropsWithoutRef } from 'react'

import { Link } from '@/i18n/routing'

// Files in /public such as /cv.pdf have no locale prefix.
const isFile = (href: string) => /\.[a-z0-9]+$/i.test(href)

type AppLinkProps = Omit<ComponentPropsWithoutRef<'a'>, 'href'> & {
  href: string
}

// Pages keep the reader's current language. Files and other sites use a plain
// anchor, because adding /th or /en to them would break the link.
export function AppLink ({ href, rel, ...props }: AppLinkProps) {
  if (href.startsWith('/') && !isFile(href)) {
    return <Link href={href} rel={rel} {...props} />
  }

  return (
    <a
      href={href}
      rel={rel ?? (props.target === '_blank' ? 'noopener noreferrer' : undefined)}
      {...props}
    />
  )
}
