import { hasLocale } from 'next-intl'
import { getRequestConfig } from 'next-intl/server'

import messages from '../../messages.json'
import { routing } from './routing'

export default getRequestConfig(async ({ requestLocale }) => {
  // This typically corresponds to the `[locale]` segment
  const requested = await requestLocale
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale

  return { locale, messages: messages[locale] }
})
