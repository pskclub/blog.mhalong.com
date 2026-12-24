import { type ImageProps } from 'next/image'

import logoGolang from '@/images/logos/golang.svg'
import logoIgetdorm from '@/images/logos/igetdorm.png'
import logoMhalong from '@/images/favicon.png'

export interface Project {
  // Name and description are in messages.json under projects.items.<id>
  id: 'paysync' | 'qraft' | 'name' | 'mineCore' | 'igetdorm'
  logo: ImageProps['src']
  link?: { href: string; label: string }
}

// The first three are also shown on the home page.
export const projects: Project[] = [
  {
    id: 'paysync',
    logo: logoMhalong,
    link: {
      href: 'https://paysync.mhalong.com',
      label: 'paysync.mhalong.com',
    },
  },
  {
    id: 'mineCore',
    logo: logoGolang,
    link: {
      href: 'https://pskclub.github.io/mine-core/',
      label: 'pskclub.github.io/mine-core',
    },
  },
  {
    id: 'qraft',
    logo: logoMhalong,
    link: { href: 'https://qr.mhalong.com', label: 'qr.mhalong.com' },
  },
  {
    id: 'name',
    logo: logoMhalong,
    link: { href: 'https://name.mhalong.com', label: 'name.mhalong.com' },
  },
  // No link: its Facebook page hides behind a login.
  { id: 'igetdorm', logo: logoIgetdorm },
]
