import type { Metadata } from 'next'

import type { Media, Page, Post, Config } from '../payload-types'

import { buildPageMetadata, DEFAULT_OG_IMAGE, FULL_SITE_TITLE, SITE_NAME } from './seo'
import { getServerSideURL } from './getURL'

export const getDocImageURL = (image?: Media | Config['db']['defaultIDType'] | null): string => {
  const serverUrl = getServerSideURL()

  let url = `${serverUrl}${DEFAULT_OG_IMAGE}`

  if (image && typeof image === 'object' && 'url' in image && image.url) {
    const ogUrl = image.sizes?.og?.url

    url = ogUrl ? serverUrl + ogUrl : serverUrl + image.url
  }

  return url
}

export const generateMeta = async (args: {
  doc: Partial<Page> | Partial<Post> | null
  collection?: 'pages' | 'posts'
}): Promise<Metadata> => {
  const { doc, collection = 'pages' } = args

  const ogImage = getDocImageURL(doc?.meta?.image)

  const rawTitle = doc?.meta?.title || doc?.title
  const title = rawTitle ? `${rawTitle} | ${SITE_NAME}` : FULL_SITE_TITLE

  const rawSlug =
    typeof doc?.slug === 'string'
      ? doc.slug
      : Array.isArray(doc?.slug)
        ? (doc.slug as string[]).join('/')
        : ''

  const canonicalPath =
    collection === 'posts'
      ? rawSlug
        ? `/posts/${rawSlug}`
        : '/posts'
      : !rawSlug || rawSlug === 'home'
        ? '/'
        : `/${rawSlug}`

  return buildPageMetadata({
    title,
    description: doc?.meta?.description,
    path: canonicalPath,
    image: ogImage,
    type: collection === 'posts' ? 'article' : 'website',
    publishedTime:
      collection === 'posts' && doc && 'publishedAt' in doc && doc.publishedAt
        ? doc.publishedAt
        : undefined,
    modifiedTime: doc?.updatedAt || undefined,
  })
}
