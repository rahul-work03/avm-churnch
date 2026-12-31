import type { MetadataRoute } from 'next'
import { DEFAULT_DESCRIPTION, FAVICON_VERSION, SITE_NAME, SITE_TAGLINE } from '@/utilities/seo'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} — ${SITE_TAGLINE}`,
    short_name: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    start_url: '/',
    display: 'standalone',
    background_color: '#fdfbf3',
    theme_color: '#0b0c1c',
    orientation: 'portrait-primary',
    icons: [
      {
        src: `/icon-192.png?v=${FAVICON_VERSION}`,
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: `/icon-512.png?v=${FAVICON_VERSION}`,
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: `/apple-touch-icon.png?v=${FAVICON_VERSION}`,
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  }
}
