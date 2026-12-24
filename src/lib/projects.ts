import { type ImageProps } from 'next/image'

import logoGolang from '@/images/logos/golang.svg'
import logoIgetdorm from '@/images/logos/igetdorm.png'
import logoMhalong from '@/images/favicon.png'

export interface Project {
  // Name and description are in messages.json under projects.items.<id>
  id: 'paysync' | 'chords' | 'qraft' | 'name' | 'mineCore' | 'igetdorm'
  logo: ImageProps['src']
  logoBackground?: string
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
    id: 'chords',
    logo: 'https://chords.mhalong.com/logo.png',
    // The logo is white, so it needs a colour behind it.
    logoBackground: 'bg-orange-500',
    link: {
      href: 'https://chords.mhalong.com',
      label: 'chords.mhalong.com',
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
