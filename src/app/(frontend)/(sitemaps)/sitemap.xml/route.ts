import { getServerSideSitemapIndex } from 'next-sitemap'
import { getServerSideURL } from '@/utilities/getURL'

export async function GET() {
  const siteUrl = getServerSideURL()

  return getServerSideSitemapIndex([
    `${siteUrl}/pages-sitemap.xml`,
    `${siteUrl}/posts-sitemap.xml`,
  ])
}
