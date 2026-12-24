import { notFound } from 'next/navigation'

// Unknown addresses under /th and /en show the 404 page in that language.
export default function UnknownPage () {
  notFound()
}
