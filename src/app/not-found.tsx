// Only for addresses outside /th and /en, such as a missing file. It must not
// read the language: Next.js renders it along with every page, and that would
// stop the pages from being static.
export default function NotFound () {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center gap-4 bg-white text-zinc-800">
        <h1 className="text-2xl font-bold">404: Page not found</h1>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/" className="underline">
          Go to mhalong.com
        </a>
      </body>
    </html>
  )
}
