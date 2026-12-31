import type { Metadata } from 'next'
import { getServerSideURL, PRODUCTION_SITE_URL } from './getURL'

export const SITE_NAME = 'Ankur Narula Ministries'
export const SITE_TAGLINE = 'The Church of Signs and Wonders'
export const FULL_SITE_TITLE = `${SITE_NAME} | ${SITE_TAGLINE}`
export const DEFAULT_DESCRIPTION =
  'Experience the power of Jesus Christ through signs, wonders, healing, and living faith. Official website of Ankur Narula Ministries (The Church of Signs and Wonders), led by Apostle Dr. Ankur Yoseph Narula and Pastor Sonia Yoseph Narula in Khambra, Jalandhar, Punjab, India.'
export const DEFAULT_OG_IMAGE = '/og-image.png'
export const TWITTER_HANDLE = '@apostleankur'
export const FAVICON_VERSION = 'anm1'

export const DEFAULT_KEYWORDS = [
  'Ankur Narula Ministries',
  'The Church of Signs and Wonders',
  'Apostle Ankur Yoseph Narula',
  'Pastor Sonia Yoseph Narula',
  'Khambra Church Jalandhar',
  'Prayer Request Ankur Narula Ministries',
  'Zoom Lay Hand Prayer',
  'Prayer Mountain Khambra',
  'Christian Revival Ministry India',
]

export { PRODUCTION_SITE_URL }

/**
 * Normalizes a route path or full URL into a clean absolute URL using getServerSideURL().
 */
export function resolveAbsoluteUrl(pathOrUrl = '/'): string {
  const baseUrl = getServerSideURL()
  if (!pathOrUrl || pathOrUrl === '/') {
    return `${baseUrl}/`
  }

  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl
  }

  const normalizedPath = (pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`).replace(
    /\/+$/,
    '',
  )

  return normalizedPath ? `${baseUrl}${normalizedPath}` : `${baseUrl}/`
}

export interface BuildPageMetadataOptions {
  title: string
  description?: string | null
  path?: string
  image?: string | null
  imageAlt?: string
  type?: 'website' | 'article'
  noIndex?: boolean
  follow?: boolean
  keywords?: string[]
  publishedTime?: string
  modifiedTime?: string
}

/**
 * Builds consistent Next.js Metadata with self-referencing canonical URL,
 * OpenGraph card, Twitter/X summary_large_image card, and crawl directives.
 */
export function buildPageMetadata(options: BuildPageMetadataOptions): Metadata {
  const {
    title,
    description,
    path = '/',
    image,
    imageAlt,
    type = 'website',
    noIndex = false,
    follow,
    keywords,
    publishedTime,
    modifiedTime,
  } = options

  const hasBrandSuffix =
    title.includes('|') ||
    title.toLowerCase().includes('ankur narula') ||
    title.toLowerCase().includes('signs and wonders')

  const resolvedTitle = hasBrandSuffix ? title : `${title} | ${SITE_NAME}`
  const resolvedDescription = (description && description.trim()) || DEFAULT_DESCRIPTION
  const canonicalUrl = resolveAbsoluteUrl(path)
  const resolvedImageUrl = resolveAbsoluteUrl(image || DEFAULT_OG_IMAGE)
  const shouldFollow = follow ?? !noIndex

  return {
    title: {
      absolute: resolvedTitle,
    },
    description: resolvedDescription,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type,
      locale: 'en_IN',
      url: canonicalUrl,
      siteName: `${SITE_NAME} — ${SITE_TAGLINE}`,
      title: resolvedTitle,
      description: resolvedDescription,
      images: [
        {
          url: resolvedImageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt || resolvedTitle,
        },
      ],
      ...(type === 'article' && publishedTime ? { publishedTime } : {}),
      ...(type === 'article' && modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      site: TWITTER_HANDLE,
      creator: TWITTER_HANDLE,
      title: resolvedTitle,
      description: resolvedDescription,
      images: [resolvedImageUrl],
    },
    robots: noIndex
      ? {
          index: false,
          follow: shouldFollow,
          googleBot: {
            index: false,
            follow: shouldFollow,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
  }
}
