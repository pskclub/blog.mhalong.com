const WORDS_PER_MINUTE = 220

// Thai has no spaces between words, so counting by spaces (as dev.to does)
// turns a long Thai article into "1 min". Intl.Segmenter knows where Thai
// words end, and it counts English words in the same text correctly too.
const segmenter = new Intl.Segmenter('th', { granularity: 'word' })

export function readingMinutes (html: string) {
  const text = html.replace(/<[^>]+>/g, ' ').replace(/&[a-z0-9#]+;/gi, ' ')

  let words = 0
  for (const segment of segmenter.segment(text)) {
    if (segment.isWordLike) words++
  }

  return Math.max(1, Math.round(words / WORDS_PER_MINUTE))
}
