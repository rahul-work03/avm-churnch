import { getServerSideSitemap } from 'next-sitemap'
import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getServerSideURL } from '@/utilities/getURL'

const getPostsSitemap = unstable_cache(
  async () => {
    const SITE_URL = getServerSideURL()
    const dateFallback = new Date().toISOString()

    try {
      const payload = await getPayload({ config })
      const results = await payload.find({
        collection: 'posts',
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

      const posts = (results.docs || []) as unknown as Array<{
        slug?: string | null
        updatedAt?: string | null
      }>

      return posts
        .filter((post) => Boolean(post?.slug))
        .map((post) => ({
          loc: `${SITE_URL}/posts/${post?.slug}`,
          lastmod: post.updatedAt || dateFallback,
          changefreq: 'weekly' as const,
          priority: 0.7,
        }))
    } catch {
      return []
    }
  },
  ['posts-sitemap'],
  {
    tags: ['posts-sitemap'],
  },
)

export async function GET() {
  const sitemap = await getPostsSitemap()

  return getServerSideSitemap(sitemap)
}
