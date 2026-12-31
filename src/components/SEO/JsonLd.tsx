import React from 'react'
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  resolveAbsoluteUrl,
  SITE_NAME,
  SITE_TAGLINE,
} from '@/utilities/seo'
import { getServerSideURL } from '@/utilities/getURL'

function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

export function OrganizationJsonLd() {
  const siteUrl = getServerSideURL()

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Church', 'Organization'],
        '@id': `${siteUrl}/#organization`,
        name: SITE_NAME,
        alternateName: SITE_TAGLINE,
        description: DEFAULT_DESCRIPTION,
        url: `${siteUrl}/`,
        logo: {
          '@type': 'ImageObject',
          url: resolveAbsoluteUrl('/avm_church_logo.webp'),
        },
        image: resolveAbsoluteUrl(DEFAULT_OG_IMAGE),
        foundingDate: '2004',
        founder: [
          {
            '@type': 'Person',
            name: 'Apostle Dr. Ankur Yoseph Narula',
            jobTitle: 'Founder & Senior Pastor',
          },
          {
            '@type': 'Person',
            name: 'Pastor Sonia Yoseph Narula',
            jobTitle: 'Co-Founder & Senior Pastor',
          },
        ],
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Khambra, Near TV Tower, Nakodar Road',
          addressLocality: 'Jalandhar',
          addressRegion: 'Punjab',
          postalCode: '144026',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 31.273939,
          longitude: 75.560734,
        },
        telephone: '+91-181-520-7777',
        email: 'info@ankurnarula.org',
        sameAs: [
          'https://www.youtube.com/@ankurnarulaministries',
          'https://www.facebook.com/ankurnarulaministries/',
          'https://www.instagram.com/ankurnarulaministries',
          'https://x.com/apostleankur',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: `${SITE_NAME} — ${SITE_TAGLINE}`,
        publisher: {
          '@id': `${siteUrl}/#organization`,
        },
        inLanguage: 'en-IN',
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${siteUrl}/search?q={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(graph) }}
    />
  )
}

export interface ProductJsonLdProps {
  title: string
  description: string
  slug: string
  image?: string | null
  price: number
  inStock?: boolean
  author?: string | null
  category?: string | null
  rating?: number | null
}

export function ProductJsonLd({
  title,
  description,
  slug,
  image,
  price,
  inStock = true,
  author,
  category,
  rating,
}: ProductJsonLdProps) {
  const siteUrl = getServerSideURL()
  const productUrl = resolveAbsoluteUrl(`/store/${slug}`)
  const isBook = !category || category.toLowerCase() === 'book' || category.toLowerCase() === 'hymnal'

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': isBook ? ['Product', 'Book'] : 'Product',
    name: title,
    description,
    url: productUrl,
    image: [resolveAbsoluteUrl(image || DEFAULT_OG_IMAGE)],
    brand: {
      '@type': 'Organization',
      name: SITE_NAME,
    },
    ...(author
      ? {
          author: {
            '@type': 'Person',
            name: author,
          },
        }
      : {}),
    offers: {
      '@type': 'Offer',
      url: productUrl,
      priceCurrency: 'INR',
      price: Number(price).toFixed(2),
      availability: inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      seller: {
        '@id': `${siteUrl}/#organization`,
      },
    },
    ...(rating && rating >= 1 && rating <= 5
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: rating,
            bestRating: 5,
            ratingCount: 12,
          },
        }
      : {}),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
    />
  )
}

export interface ArticleJsonLdProps {
  title: string
  description?: string | null
  slug: string
  image?: string | null
  publishedAt?: string | null
  updatedAt?: string | null
}

export function ArticleJsonLd({
  title,
  description,
  slug,
  image,
  publishedAt,
  updatedAt,
}: ArticleJsonLdProps) {
  const siteUrl = getServerSideURL()
  const articleUrl = resolveAbsoluteUrl(`/posts/${slug}`)

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: description || DEFAULT_DESCRIPTION,
    image: [resolveAbsoluteUrl(image || DEFAULT_OG_IMAGE)],
    url: articleUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    ...(publishedAt ? { datePublished: publishedAt } : {}),
    ...(updatedAt ? { dateModified: updatedAt } : {}),
    author: {
      '@id': `${siteUrl}/#organization`,
    },
    publisher: {
      '@id': `${siteUrl}/#organization`,
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
    />
  )
}
