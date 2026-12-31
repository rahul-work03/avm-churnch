import { getServerSideSitemap, type ISitemapField } from 'next-sitemap'
import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getServerSideURL } from '@/utilities/getURL'
import { testimonialsData } from '@/data/testimonialsData'

const STATIC_ROUTES: Array<{
  path: string
  priority: number
  changefreq: ISitemapField['changefreq']
}> = [
  { path: '/', priority: 1.0, changefreq: 'daily' },
  { path: '/about', priority: 0.9, changefreq: 'weekly' },
  { path: '/ministries', priority: 0.9, changefreq: 'weekly' },
  { path: '/prayer-request', priority: 0.9, changefreq: 'weekly' },
  { path: '/zoom-lay-hand', priority: 0.9, changefreq: 'weekly' },
  { path: '/events', priority: 0.9, changefreq: 'daily' },
  { path: '/branches', priority: 0.9, changefreq: 'weekly' },
  { path: '/testimonials', priority: 0.9, changefreq: 'weekly' },
  { path: '/store', priority: 0.85, changefreq: 'weekly' },
  { path: '/give', priority: 0.85, changefreq: 'monthly' },
  { path: '/contact', priority: 0.85, changefreq: 'monthly' },
  { path: '/prayer-mountain', priority: 0.8, changefreq: 'weekly' },
  { path: '/prayer-house', priority: 0.8, changefreq: 'weekly' },
  { path: '/bible-college', priority: 0.8, changefreq: 'monthly' },
  { path: '/sophia-institute', priority: 0.8, changefreq: 'monthly' },
  { path: '/multimedia-college', priority: 0.8, changefreq: 'monthly' },
  { path: '/sunday-school', priority: 0.8, changefreq: 'monthly' },
  { path: '/gallery', priority: 0.8, changefreq: 'weekly' },
  { path: '/posts', priority: 0.75, changefreq: 'weekly' },
  { path: '/privacy-policy', priority: 0.4, changefreq: 'yearly' },
  { path: '/terms-and-conditions', priority: 0.4, changefreq: 'yearly' },
  { path: '/shipping-and-delivery-policy', priority: 0.4, changefreq: 'yearly' },
  { path: '/cancellation-and-refund-policy', priority: 0.4, changefreq: 'yearly' },
]

const DEFAULT_PRODUCT_SLUGS = [
  'abhishikth-geeton-ki-mala-hindi-book',
  'sanatan-parameswar-kaun-hai-hindi-religious',
]

const EXCLUDED_SLUGS = new Set(['search', 'terms', 'church-branches'])

function cleanSlug(input?: string | null): string {
  if (!input) return ''
  return input
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
}

const getPagesSitemap = unstable_cache(
  async (): Promise<ISitemapField[]> => {
    const SITE_URL = getServerSideURL()
    const dateFallback = new Date().toISOString()
    const entriesByUrl = new Map<string, ISitemapField>()

    const addEntry = (entry: ISitemapField) => {
      if (!entriesByUrl.has(entry.loc)) {
        entriesByUrl.set(entry.loc, entry)
      }
    }

    // 1. Canonical static Next.js routes
    for (const route of STATIC_ROUTES) {
      const loc = route.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${route.path}`
      addEntry({
        loc,
        lastmod: dateFallback,
        changefreq: route.changefreq,
        priority: route.priority,
      })
    }

    // 2. Dynamic Payload CMS pages, products, and testimonies
    try {
      const payload = await getPayload({ config })

      const [pagesResult, productsResult, testimonialsResult] = await Promise.all([
        payload
          .find({
            collection: 'pages',
            overrideAccess: false,
            draft: false,
            depth: 0,
            limit: 1000,
            pagination: false,
            where: {
              _status: {
                equals: 'published',
              },
            },
            select: {
              slug: true,
              updatedAt: true,
            },
          })
          .catch(() => ({ docs: [] })),
        payload
          .find({
            collection: 'products',
            depth: 0,
            limit: 500,
            pagination: false,
            select: {
              slug: true,
              updatedAt: true,
            },
          })
          .catch(() => ({ docs: [] })),
        payload
          .find({
            collection: 'testimonials',
            depth: 0,
            limit: 500,
            pagination: false,
            select: {
              slug: true,
              updatedAt: true,
            },
          })
          .catch(() => ({ docs: [] })),
      ])

      const pages = (pagesResult.docs || []) as Array<{
        slug?: string | null
        updatedAt?: string | null
      }>
      for (const page of pages) {
        if (!page?.slug || EXCLUDED_SLUGS.has(page.slug)) continue
        const loc = page.slug === 'home' ? `${SITE_URL}/` : `${SITE_URL}/${page.slug}`
        entriesByUrl.set(loc, {
          loc,
          lastmod: page.updatedAt || dateFallback,
          changefreq: page.slug === 'home' ? 'daily' : 'weekly',
          priority: page.slug === 'home' ? 1.0 : 0.7,
        })
      }

      const products = (productsResult.docs || []) as Array<{
        slug?: string | null
        updatedAt?: string | null
      }>
      for (const product of products) {
        if (!product?.slug) continue
        addEntry({
          loc: `${SITE_URL}/store/${product.slug}`,
          lastmod: product.updatedAt || dateFallback,
          changefreq: 'weekly',
          priority: 0.75,
        })
      }

      const testimonials = (testimonialsResult.docs || []) as Array<{
        slug?: string | null
        updatedAt?: string | null
      }>
      for (const testimony of testimonials) {
        const normalized = cleanSlug(testimony?.slug)
        if (!normalized) continue
        addEntry({
          loc: `${SITE_URL}/testimonials/${normalized}`,
          lastmod: testimony.updatedAt || dateFallback,
          changefreq: 'monthly',
          priority: 0.7,
        })
      }
    } catch {
      // Gracefully fall back to static + seed items if DB is unavailable
    }

    // 3. Ensure default store products and fallback testimonies are always indexed
    for (const slug of DEFAULT_PRODUCT_SLUGS) {
      addEntry({
        loc: `${SITE_URL}/store/${slug}`,
        lastmod: dateFallback,
        changefreq: 'weekly',
        priority: 0.75,
      })
    }

    for (const testimony of testimonialsData) {
      const normalized = cleanSlug(testimony.slug)
      if (!normalized) continue
      addEntry({
        loc: `${SITE_URL}/testimonials/${normalized}`,
        lastmod: dateFallback,
        changefreq: 'monthly',
        priority: 0.7,
      })
    }

    return Array.from(entriesByUrl.values())
  },
  ['pages-sitemap'],
  {
    tags: ['pages-sitemap'],
  },
)

export async function GET() {
  const sitemap = await getPagesSitemap()

  return getServerSideSitemap(sitemap)
}
