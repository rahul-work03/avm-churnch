import type { Metadata } from 'next'
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  FULL_SITE_TITLE,
  resolveAbsoluteUrl,
  SITE_NAME,
  SITE_TAGLINE,
} from './seo'

const getDefaultOpenGraph = (): Metadata['openGraph'] => ({
  type: 'website',
  locale: 'en_IN',
  description: DEFAULT_DESCRIPTION,
  images: [
    {
      url: resolveAbsoluteUrl(DEFAULT_OG_IMAGE),
      width: 1200,
      height: 630,
      alt: FULL_SITE_TITLE,
    },
  ],
  siteName: `${SITE_NAME} — ${SITE_TAGLINE}`,
  title: FULL_SITE_TITLE,
})

export const mergeOpenGraph = (og?: Metadata['openGraph']): Metadata['openGraph'] => {
  const defaults = getDefaultOpenGraph()
  return {
    ...defaults,
    ...og,
    images: og?.images ? og.images : defaults?.images,
  }
}
