import canUseDOM from './canUseDOM'

export const PRODUCTION_SITE_URL = 'https://ankurnarula.org'

const stripTrailingSlash = (url: string) => url.replace(/\/+$/, '')

export const getServerSideURL = (): string => {
  const envUrl = process.env.NEXT_PUBLIC_SERVER_URL?.trim()
  if (envUrl) {
    return stripTrailingSlash(envUrl)
  }

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return stripTrailingSlash(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
  }

  if (process.env.NODE_ENV === 'production') {
    return PRODUCTION_SITE_URL
  }

  return 'http://localhost:3000'
}

export const getClientSideURL = (): string => {
  if (canUseDOM) {
    const protocol = window.location.protocol
    const domain = window.location.hostname
    const port = window.location.port

    return `${protocol}//${domain}${port ? `:${port}` : ''}`
  }

  if (process.env.NEXT_PUBLIC_SERVER_URL?.trim()) {
    return stripTrailingSlash(process.env.NEXT_PUBLIC_SERVER_URL.trim())
  }

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return stripTrailingSlash(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
  }

  return PRODUCTION_SITE_URL
}
