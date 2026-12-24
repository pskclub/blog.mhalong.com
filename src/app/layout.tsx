import { type ReactNode } from 'react'
import '@/styles/tailwind.css'

// Since we have a `not-found.tsx` page on the root, a layout file is required.
// BaseLayout renders <html> and <body>, because only it knows the language.
export default function RootLayout ({ children }: { children: ReactNode }) {
  return children
}
